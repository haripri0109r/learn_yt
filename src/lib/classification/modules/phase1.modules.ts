/**
 * All five scoring modules in a single file for Phase 1.
 * Each module implements ClassificationModule and is independently testable.
 *
 * Modules:
 *   1. EduScorerModule      — educational taxonomy matching
 *   2. EntScorerModule      — entertainment taxonomy matching
 *   3. TopicMatcherModule   — direct topic keyword matching
 *   4. IntentScorerModule   — stemmed + synonym-expanded intent
 *   5. NegativeDetectorModule — clickbait / caps / exclamation penalties
 */

import {
  ClassificationModule, ModuleResult, NormalizedMetadata, SessionContext, ContentCategory, NegativeSignals,
} from '../types';
import { getCompiledTaxonomy } from '../taxonomy';
import { getTopicSynonyms } from '../nlp/topic-synonyms';
import { PorterStemmer } from '../nlp/stemmer';
import { levenshtein, clamp, normalize } from '../utils/math';

// Saturation values: raw scores at or above these are capped at 100
const EDU_SATURATION  = 200;
const ENT_SATURATION  = 200;
const TOPIC_SATURATION = 150;
const INTENT_SATURATION = 150;

// ============================================================================
// 1. Educational Scorer
// ============================================================================
export class EduScorerModule implements ClassificationModule {
  readonly id = 'edu-scorer';
  readonly version = '1.0.0';
  readonly phase = 1 as const;
  readonly featureFlag = null;

  evaluate(meta: NormalizedMetadata, _ctx: SessionContext): ModuleResult {
    const ac = getCompiledTaxonomy();
    const hits = ac.search(meta.normalizedText).filter(h => h.type === 'EDU');

    let rawScore = 0;
    const matchedKeywords: string[] = [];
    const matchedCategories = new Set<string>();

    for (const hit of hits) {
      rawScore += hit.weight;
      matchedKeywords.push(hit.keyword);
      matchedCategories.add(hit.category);
    }

    // Structural educational patterns (sequential tutorial numbering, course structure, instructional phrasing)
    const rawText = `${meta.title} ${meta.normalizedText}`;
    if (/(?:#\s*\d+|\blecture\s*\d+\b|\blesson\s*\d+\b|\bchapter\s*\d+\b)/i.test(rawText)) {
      rawScore += 35;
      matchedKeywords.push('structural:series-numbering');
      matchedCategories.add('GENERAL_EDUCATION');
    }

    if (/\b(?:what is|how to|why does|how do|how [a-z0-9_-]+ (?:work|works|are made|produce|functions)|introduction to|step by step|for beginners|from scratch|crash course|full course|cheat sheet)\b/i.test(rawText)) {
      rawScore += 40;
      matchedKeywords.push('structural:instructional-phrasing');
      matchedCategories.add('GENERAL_EDUCATION');
    }

    const score = normalize(rawScore, EDU_SATURATION);

    return {
      moduleId: this.id,
      moduleVersion: this.version,
      score,
      weight: 1.0,
      matchedKeywords: [...new Set(matchedKeywords)].slice(0, 15),
      matchedCategories: [...matchedCategories] as ContentCategory[],
      reasons: score > 0
        ? [`Educational signals (${score.toFixed(0)}): ${[...new Set(matchedKeywords)].slice(0, 5).join(', ')}`]
        : ['No educational signals detected'],
    };
  }
}

// ============================================================================
// 2. Entertainment Scorer
// ============================================================================
export class EntScorerModule implements ClassificationModule {
  readonly id = 'ent-scorer';
  readonly version = '1.0.0';
  readonly phase = 1 as const;
  readonly featureFlag = null;

  evaluate(meta: NormalizedMetadata, _ctx: SessionContext): ModuleResult {
    const ac = getCompiledTaxonomy();
    const hits = ac.search(meta.normalizedText).filter(h => h.type === 'ENT');

    let rawScore = 0;
    const matchedKeywords: string[] = [];
    const matchedCategories = new Set<string>();

    for (const hit of hits) {
      rawScore += hit.weight;
      matchedKeywords.push(hit.keyword);
      matchedCategories.add(hit.category);
    }

    const score = normalize(rawScore, ENT_SATURATION);

    return {
      moduleId: this.id,
      moduleVersion: this.version,
      score,
      weight: 1.0,
      matchedKeywords: [...new Set(matchedKeywords)].slice(0, 15),
      matchedCategories: [...matchedCategories] as ContentCategory[],
      reasons: score > 0
        ? [`Entertainment signals (${score.toFixed(0)}): ${[...new Set(matchedKeywords)].slice(0, 5).join(', ')}`]
        : ['No entertainment signals detected'],
    };
  }
}

function escapeRegExp(str: string): string {
  return str.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
}

function containsWord(text: string, word: string): boolean {
  const escaped = escapeRegExp(word);
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
}

function containsPrefixWord(text: string, prefix: string): boolean {
  const escaped = escapeRegExp(prefix);
  return new RegExp(`\\b${escaped}`, 'i').test(text);
}

// ============================================================================
// 3. Topic Matcher
// ============================================================================
export class TopicMatcherModule implements ClassificationModule {
  readonly id = 'topic-matcher';
  readonly version = '1.0.0';
  readonly phase = 1 as const;
  readonly featureFlag = null;

  evaluate(meta: NormalizedMetadata, ctx: SessionContext): ModuleResult {
    const { keywords, topic } = ctx;
    const text = meta.normalizedText;
    let rawScore = 0;
    const matched: string[] = [];

    // Direct keyword matches (from user's session keyword list)
    for (const kw of keywords) {
      const lk = kw.toLowerCase().trim();
      if (!lk) continue;

      if (containsWord(text, lk)) {
        rawScore += 50;
        matched.push(lk);
      } else if (lk.length >= 4) {
        const slice = lk.slice(0, -1);
        if (containsPrefixWord(text, slice)) {
          rawScore += 25;
          matched.push(`~${lk}`);
        }
      }
    }

    // Also try direct topic string match
    if (topic) {
      const lTopic = topic.toLowerCase().trim();
      if (lTopic && containsWord(text, lTopic)) {
        rawScore += 40;
        matched.push(lTopic);
      }
    }

    const score = normalize(rawScore, TOPIC_SATURATION);

    return {
      moduleId: this.id,
      moduleVersion: this.version,
      score,
      weight: 1.0,
      matchedKeywords: [...new Set(matched)],
      reasons: score > 0
        ? [`Topic match (${score.toFixed(0)}): "${[...new Set(matched)].join('", "')}" found in metadata`]
        : [`No match for topic "${topic}"`],
    };
  }
}

// ============================================================================
// 4. Intent Scorer
// ============================================================================
const stemmer = new PorterStemmer();

export class IntentScorerModule implements ClassificationModule {
  readonly id = 'intent-scorer';
  readonly version = '1.0.0';
  readonly phase = 1 as const;
  readonly featureFlag = null;

  evaluate(meta: NormalizedMetadata, ctx: SessionContext): ModuleResult {
    const rawTopic = ctx.topic ?? '';
    const normalizedTopic = rawTopic.toLowerCase().trim();

    if (!normalizedTopic) {
      return {
        moduleId: this.id,
        moduleVersion: this.version,
        score: 0,
        weight: 1.0,
        matchedKeywords: [],
        reasons: ['No active topic specified for intent scoring'],
      };
    }

    const synonyms = getTopicSynonyms(normalizedTopic);
    // Filter out any empty, whitespace, or short synonym stems
    const validPairs = synonyms
      .map(s => ({ original: s, cleaned: s.toLowerCase().trim() }))
      .filter(p => p.cleaned.length >= 2)
      .map(p => ({ original: p.original, stem: stemmer.stem(p.cleaned) }))
      .filter(p => p.stem.length >= 2);

    if (validPairs.length === 0) {
      return {
        moduleId: this.id,
        moduleVersion: this.version,
        score: 0,
        weight: 1.0,
        matchedKeywords: [],
        reasons: [`No valid synonyms found for "${normalizedTopic}"`],
      };
    }

    const videoStems = meta.tokens.filter(t => t && t.length >= 2); // already stemmed by normalizer

    let rawScore = 0;
    const matched: string[] = [];

    for (const vStem of videoStems) {
      for (const pair of validPairs) {
        const sStem = pair.stem;
        if (vStem === sStem) {
          rawScore += 15;  // exact stem match
          matched.push(pair.original);
          break;
        }
        if (sStem.length >= 3 && vStem.length >= 3 && (vStem.startsWith(sStem) || sStem.startsWith(vStem))) {
          rawScore += 8;   // partial match
          matched.push(`~${pair.original}`);
          break;
        }
        if (sStem.length >= 4 && vStem.length >= 4 && levenshtein(vStem, sStem, 2) <= 2) {
          rawScore += 4;   // fuzzy match (typo tolerance)
          matched.push(`≈${pair.original}`);
          break;
        }
      }
    }

    const score = normalize(rawScore, INTENT_SATURATION);

    return {
      moduleId: this.id,
      moduleVersion: this.version,
      score,
      weight: 1.0,
      matchedKeywords: [...new Set(matched)].slice(0, 10),
      reasons: score > 0
        ? [`Intent match (${score.toFixed(0)}): synonym hits: ${[...new Set(matched)].slice(0, 5).join(', ')}`]
        : [`Low intent — few synonym hits for "${normalizedTopic}"`],
    };
  }
}

// ============================================================================
// 5. Negative Signal Detector
// ============================================================================
const CLICKBAIT_PATTERNS: string[] = [
  'omg','shocking','you won\'t believe','insane','impossible','gone wrong',
  'must watch','watch till end','don\'t skip','wait for it','last to leave',
  'i can\'t believe','emotional','actually happened','exposing','exposed',
  'truth revealed','secret revealed','gone viral','breaking news','urgent',
  'warning','must see','jaw dropping','unbelievable','mind blowing','mindblowing',
  'extreme challenge','viral challenge','tiktok challenge','worlds biggest',
  'i survived','spending 24 hours','24 hours in','best in the world',
  'never been done','nobody has ever','first time ever','changed my life',
  'they said it was impossible','police called','ambulance called',
];

export class NegativeDetectorModule implements ClassificationModule {
  readonly id = 'negative-detector';
  readonly version = '1.0.0';
  readonly phase = 1 as const;
  readonly featureFlag = null;

  evaluate(meta: NormalizedMetadata, _ctx: SessionContext): ModuleResult {
    const lowerTitle = meta.title.toLowerCase();
    const clickbaitHits = CLICKBAIT_PATTERNS.filter(p => lowerTitle.includes(p));

    let penalty = 0;
    if (meta.capsRatio > 0.45) {
      penalty += Math.min((meta.capsRatio - 0.40) * 50, 15); // caps: only when heavily all-caps
    }
    if (meta.exclCount > 1) {
      penalty += Math.min((meta.exclCount - 1) * 4, 10);      // exclamation: only when 2 or more
    }
    penalty += Math.min(clickbaitHits.length * 5, 15);        // clickbait: up to 15pts
    penalty = Math.min(penalty, 40);                           // hard cap at 40

    const signals: NegativeSignals = {
      capsRatio: meta.capsRatio,
      exclCount: meta.exclCount,
      clickbaitHits,
      totalPenalty: penalty,
    };

    const reasons: string[] = [];
    if (meta.capsRatio > 0.5) reasons.push(`High ALL-CAPS ratio: ${(meta.capsRatio * 100).toFixed(0)}%`);
    if (meta.exclCount > 1) reasons.push(`Excessive exclamation marks: ${meta.exclCount}`);
    if (clickbaitHits.length > 0) reasons.push(`Clickbait patterns: "${clickbaitHits.slice(0, 3).join('", "')}"`);

    return {
      moduleId: this.id,
      moduleVersion: this.version,
      score: penalty,  // higher = more negative (penalty applied in aggregator)
      weight: 1.0,
      reasons: reasons.length > 0 ? reasons : ['No negative signals detected'],
      metadata: signals as unknown as Record<string, unknown>,
    };
  }
}
