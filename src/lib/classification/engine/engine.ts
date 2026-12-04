/**
 * Classification Engine — 6-Stage Pipeline
 *
 * Stage 1: Extract metadata from DOM element
 * Stage 2: Check tiered cache
 * Stage 3: Normalize text (NLP pipeline)
 * Stage 4: Run all enabled ClassificationModules
 * Stage 5: Aggregate module results → scores → decision
 * Stage 6: Build ClassificationResult with explainability
 *
 * The engine is platform-agnostic. Only the MetadataExtractor is
 * browser-specific. The engine itself can run in Node.js for tests.
 */

import {
  ClassificationModule, ClassificationResult, ClassificationVideoMetadata,
  ComponentScores, NegativeSignals, NormalizedMetadata, ScoringProfile,
  SessionContext, ModuleResult, ContentCategory, FeatureFlags,
  ClassificationDecision,
} from '../types';
import { normalize as normalizeMeta } from '../nlp/normalizer';
import { TieredCache } from '../cache/tiered-cache';
import { toConfidenceLabel, computeConfidence } from '../utils/confidence';
import { clamp } from '../utils/math';
import { hashString } from '../utils/hash';
import { EngineVersions } from '../version';
import { TAXONOMY_VERSION } from '../taxonomy/manifest';

export function isPlaceholderTitle(title?: string): boolean {
  if (!title) return true;
  const trimmed = title.trim();
  if (!trimmed) return true;
  return /^(?:\(\d+\+?\)\s*)?youtube(?:\s*-\s*.*)?$/i.test(trimmed);
}

export class ClassificationEngine {
  private cache = new TieredCache();
  private modules: ClassificationModule[] = [];

  constructor(modules: ClassificationModule[]) {
    this.modules = modules;
  }

  registerModule(module: ClassificationModule): void {
    this.modules.push(module);
  }

  /**
   * Main classification entry point.
   * Classifies a single video's metadata against the current session context.
   */
  classify(
    rawMeta: ClassificationVideoMetadata,
    context: SessionContext,
  ): ClassificationResult {
    const cacheKey = this.cache.buildKey(rawMeta, {
      taxonomyVersion: TAXONOMY_VERSION,
      classifierVersion: EngineVersions.classifier,
      profileId: context.activeProfile.id,
      topic: context.topic,
      flagsHash: hashString(JSON.stringify(context.flags)),
    });

    // Stage 2: Cache lookup
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    // Fast-path guard: placeholder / unhydrated titles (e.g. "(110) YouTube") have no content signal
    if (isPlaceholderTitle(rawMeta.title) && (!rawMeta.channel || isPlaceholderTitle(rawMeta.channel))) {
      const emptyScores: ComponentScores = {
        educational: 0,
        entertainment: 0,
        topic: 0,
        intent: 0,
        negativePenalty: 0,
        final: 0,
      };
      return {
        decision: 'UNCERTAIN',
        confidence: 0,
        confidenceLabel: 'LOW',
        scores: emptyScores,
        moduleResults: [],
        detectedCategories: [],
        matchedEduKeywords: [],
        matchedEntKeywords: [],
        matchedTopicSynonyms: [],
        negativeSignals: { capsRatio: 0, exclCount: 0, clickbaitHits: [], totalPenalty: 0 },
        reasons: ['Placeholder or unhydrated title detected — skipping classification until metadata arrives'],
        appliedProfile: context.activeProfile,
        taxonomyVersion: TAXONOMY_VERSION,
        classifierVersion: EngineVersions.classifier,
        timestamp: Date.now(),
      };
    }

    // Stage 3: Normalize
    const normalized = normalizeMeta(rawMeta);

    // Stage 4: Run modules
    const enabledModules = this.modules.filter(
      m => m.featureFlag === null || context.flags[m.featureFlag] !== false
    );
    const moduleResults = enabledModules.map(m => m.evaluate(normalized, context));

    // Stage 5: Aggregate
    const { scores, decision, negativeSignals } = this.aggregate(moduleResults, context.activeProfile, normalized);

    // Stage 6: Build result
    const confidence = computeConfidence(
      scores.educational, scores.entertainment,
      scores.topic, scores.intent, scores.negativePenalty,
    );

    const allEduKeywords = moduleResults
      .filter(r => r.moduleId === 'edu-scorer')
      .flatMap(r => r.matchedKeywords ?? []);

    const allEntKeywords = moduleResults
      .filter(r => r.moduleId === 'ent-scorer')
      .flatMap(r => r.matchedKeywords ?? []);

    const allTopicSynonyms = moduleResults
      .filter(r => r.moduleId === 'intent-scorer')
      .flatMap(r => r.matchedKeywords ?? []);

    const allCategories = [
      ...moduleResults.filter(r => r.moduleId === 'edu-scorer').flatMap(r => r.matchedCategories ?? []),
      ...moduleResults.filter(r => r.moduleId === 'ent-scorer').flatMap(r => r.matchedCategories ?? []),
    ] as ContentCategory[];

    const reasons = this.buildReasons(scores, decision, context, negativeSignals, moduleResults);

    const result: ClassificationResult = {
      decision,
      confidence,
      confidenceLabel: toConfidenceLabel(confidence),
      scores,
      moduleResults,
      detectedCategories: [...new Set(allCategories)],
      matchedEduKeywords: allEduKeywords,
      matchedEntKeywords: allEntKeywords,
      matchedTopicSynonyms: allTopicSynonyms,
      negativeSignals,
      reasons,
      appliedProfile: context.activeProfile,
      taxonomyVersion: TAXONOMY_VERSION,
      classifierVersion: EngineVersions.classifier,
      timestamp: Date.now(),
    };

    this.cache.set(cacheKey, result);
    return result;
  }

  private aggregate(
    moduleResults: ModuleResult[],
    profile: ScoringProfile,
    meta?: NormalizedMetadata,
  ): { scores: ComponentScores; decision: ClassificationDecision; negativeSignals: NegativeSignals } {
    const edu = moduleResults.find(r => r.moduleId === 'edu-scorer')?.score ?? 0;
    const ent = moduleResults.find(r => r.moduleId === 'ent-scorer')?.score ?? 0;
    const topic = moduleResults.find(r => r.moduleId === 'topic-matcher')?.score ?? 0;
    const intent = moduleResults.find(r => r.moduleId === 'intent-scorer')?.score ?? 0;
    const negModule = moduleResults.find(r => r.moduleId === 'negative-detector');
    const negPenalty = negModule?.score ?? 0;

    const negSignals: NegativeSignals = (negModule?.metadata as unknown as NegativeSignals) ?? {
      capsRatio: 0, exclCount: 0, clickbaitHits: [], totalPenalty: 0,
    };

    // Phase 1 formula: net score (each component normalized 0–100)
    // pro signals - con signals
    const netScore = (edu * 0.40) + (topic * 0.35) + (intent * 0.15) - (ent * 0.40) - (negPenalty * 0.50);
    const finalScore = clamp(netScore, -100, 100);

    let decision: ClassificationDecision;

    const entKeywords = moduleResults
      .filter(r => r.moduleId === 'ent-scorer')
      .flatMap(r => r.matchedKeywords ?? []);

    const hasStrongEntertainmentGenre = entKeywords.some(k => [
      'comedy', 'funny', 'funniest', 'comedian', 'roast', 'standup', 'stand up comedy', 'skit', 'parody', 'spoof', 'memes compilation',
      'reaction video', 'reaction videos', 'reacting to', 'reacts to',
      'prank', 'pranks', 'gone wrong',
      'drama', 'beef', 'exposed', 'gossip',
      'challenge', 'challenges', '24 hours', '24 hours in', '24 hours inside', 'hotel room', '$1 vs', 'cheap vs expensive',
      'vlog', 'vlogs', 'tamil vlog', 'daily vlog', 'family vlog',
      'official trailer', 'trailer', 'teaser', 'promo', 'promo video', 'first look', 'sneak peek',
      'web series', 'episode',
      'gameplay', 'playthrough',
      'official music video', 'music video', 'audio song', 'love version', 'sing', 'singing',
      'cooking', 'recipe', 'recipes', 'village cooking', 'food vlog',
      'world cup', 'match highlights', 'last over', 'thrilling finish',
      'survive', 'surviving', 'wilderness', 'to win', 'win $', 'world\'s largest', 'biggest fear', 'i ate', 'eating',
      'vines', 'vine', 'skits', 'skit', 'psycho', 'possessive', 'superstar', 'films international',
      'remix', 'soundtrack', 'cover song', 'acoustic version', 'mashup', 'concert', 'live in concert', 'in concert',
      'super over', 'wwe', 'smackdown', 'raw', 'wrestlemania', 'royal rumble', 'ufc', 'knockout', 'nba', 'nfl',
      'walkthrough', 'fight scene', 'climax scene', 'post credits', 'deleted scenes', 'bloopers', 'bigg boss', 'reality show', 'talk show',
      'giving away', 'giveaway',
      '- topic', ' - topic', 'm/v', '(m/v)', '(mv)', 'official 4k video', 'remastered video', 'video oficial', 'live session video', 'record label', 'jukebox', 'album track', 'trending song', 'viral song', 'bass boosted', 'official remastered video', 'live session',
      'trick shots', 'speed dating', 'blind dating', 'tinder in real life', 'luxury trip', 'red carpet', 'yacht party', 'in real life', 'wells in africa', 'penny to mrbeast', 'on roller skates', 'the tonight show', 'jimmy fallon', 'jimmy kimmel', 'mean tweets', 'stephen colbert', 'the late show', 'the ranveer show', 'beerbiceps', 'koffee with karan', 'dressing room stories', 'joe rogan', 'powerfuljre', 'box of lies',
      'daily dose of internet', 'most satisfying things', 'instant regret', 'will shock you', 'skibidi toilet', 'brainrot', 'what happens next', 'dhar mann',
      'fast food', 'french fries', 'scrambled eggs', 'cheaper', 'krabby patty', 'spongebob', 'kimchi', 'spicy noodle', 'fire noodle', 'gordon ramsay', 'bayashi', 'joshua weissman', 'babish', 'maangchi',
      'stand up video', 'standup video', 'hostel shenanigans', 'cheating in school', 'relatives asking', 'bargaining', 'dating apps', 'sakht launda',
      'real madrid', 'barcelona', 'manchester united', 'dribbling moves', 'goals for', 'formula 1', 'f1', 'red flags in formula 1', 'f1 vault', 'mountain bike', 'drift stunts', 'monster waves', 'bull riding', 'nhl', 'nhl goal', 'rapid chess', 'world surf league',
      'status video', 'whatsapp status', 'attitude status', 'oddly satisfying', 'satisfying video', 'kinetic sand', 'hydraulic press', 'soap carving', 'clickbait', 'failarmy', 'cinemasins', 'people are awesome', 'instant karma', 'unusual videos', 'tiktok trends',
      'prevue', 'fdfs', 'theatre response', 'movie clip', 'movie clips',
      'shark tank', 'dragons den', 'the voice', 'american idol', 'america\'s got talent', 'britain\'s got talent', 'dancing with the stars', 'rupaul', 'drag race', 'the amazing race', 'kardashians', 'real housewives', 'jersey shore', 'judge judy', 'dr. phil', 'the price is right',
      'saturday night live', 'snl', 'carryminati', 'round2hell', 'parithabangal', 'jump cuts', 'blacksheep', 'eruma saani', 'put chutney', 'tvf', 'dropout', 'viva la dirt league', 'calebcity', 'longbeachgriffy', 'prozd', 'uncle roger', 'steven he', 'cracked', 'trevor noah', 'ricky gervais',
      'food insider', 'tasty', 'bon appetit', 'munchies', 'epic meal time', 'how to cake it', 'jamie oliver', 'nigella lawson', 'sorted food', 'try guys', 'worth it', 'taco bell', 'olive garden', 'seafood boil', 'crawfish', 'ramen', 'bakes', 'pastry chef', 'deep fried', 'smash burgers', 'fondant', 'chocolate fudge cake',
      'sidemen', 'dude perfect', 'mrbeast', 'david dobrik', 'brent rivera', 'stokes twins', 'unspeakable', 'gaurav taneja', 'madan gowri', 'casey neistat', 'yes theory', 'kara and nate', 'thatwasepic', 'bigdawstv', 'kai cenat', 'adin ross', 'sssniperwolf', 'cody ko', 'danny gonzalez', 'kurtis conner', 'supercar blondie', 'donut media', 'cleetus mcfarland', 'jerryrigeverything', 'unbox therapy', 'marques brownlee', 'linus tech tips', 'desk tour', 'room tour', 'house tour', 'setup tour',
      'brown munde', 'sarpatta', 'neeye oli', 'run-up records', 'maajja',
      'lamine yamal', 'euro 2024', 'pga tour', 'the masters', 'tiger woods', 'rory mcilroy', 'badminton world championship', 'rally sweden', 'wrc', 'shahid afridi', 'gareth bale', 'bicycle kick',
    ].includes(k));

    const hasAcademicInstruction =
      /(?:\blecture\b|\banalysis\b|\btutorial\b|\bmasterclass\b|\bcurriculum\b|\btextbook\b|\bpedagogy\b|\bacademic\b)/i.test(`${meta?.title ?? ''} ${meta?.normalizedText ?? ''}`);

    const isAcademicStudyOfEntertainment =
      (hasAcademicInstruction && edu >= 20 && topic >= 30) ||
      (hasAcademicInstruction && edu >= 35);

    // Rule 1: Confidently entertainment -> BLOCK
    // Explicit entertainment genres (comedy, reactions, pranks, drama, challenges, vlogs, trailers, gameplay, music videos, sports highlights)
    // must ALWAYS be blocked, even if a topic keyword appears in the title (e.g. React comedy, MrBeast challenge, React drama).
    // Genuine entertainment signals exceeding educational signals must also be blocked unless the user topic is specifically that subject with strong instructional education.
    if (
      !isAcademicStudyOfEntertainment && (
        (hasStrongEntertainmentGenre && ent >= 25 && ent > edu) ||
        (ent >= 30 && ent >= edu && !(topic >= 30 && edu >= 35)) ||
        (ent >= 45 && edu < 35) ||
        (ent >= 20 && edu === 0)
      )
    ) {
      decision = 'BLOCK';
    }
    // Rule 2: Strict Mode check for off-topic content
    // In strict mode, educational content that is completely off-topic must be blocked.
    else if (profile.id === 'strict' && topic < 20 && intent < 20) {
      decision = 'BLOCK';
    }
    // Rule 3: Confidently educational -> ALWAYS ALLOW
    // Educational content must NEVER be blocked as entertainment, regardless of active session topic.
    else if (
      (edu >= 25 && ent < 25) ||
      (edu >= 35 && edu >= ent * 0.7) ||
      (edu >= 40) ||
      (edu >= 15 && ent === 0 && negPenalty < 10) ||
      (isAcademicStudyOfEntertainment && edu >= 20)
    ) {
      decision = 'ALLOW';
    }
    // Rule 4: Clear on-topic or search intent match with minimal entertainment -> ALLOW
    else if ((topic >= 30 || intent >= 30) && ent < 25) {
      decision = 'ALLOW';
    }
    // Rule 5: Profile threshold evaluation
    else if (finalScore >= profile.allowThreshold) {
      decision = 'ALLOW';
    } else if (finalScore <= profile.blockThreshold && (ent > edu || edu === 0)) {
      decision = 'BLOCK';
    } else {
      // Rule 6: Ambiguous or insufficient metadata -> UNCERTAIN (never aggressively blocked)
      decision = 'UNCERTAIN';
    }

    const scores: ComponentScores = {
      educational: edu,
      entertainment: ent,
      topic,
      intent,
      negativePenalty: negPenalty,
      final: finalScore,
    };

    return { scores, decision, negativeSignals: negSignals };
  }

  private buildReasons(
    scores: ComponentScores,
    decision: ClassificationDecision,
    ctx: SessionContext,
    neg: NegativeSignals,
    moduleResults: ModuleResult[],
  ): string[] {
    const reasons: string[] = [];

    // Decision summary
    reasons.push(`Decision: ${decision} — Final score: ${scores.final.toFixed(1)} (profile: ${ctx.activeProfile.name})`);

    // Module-level reasons
    for (const mod of moduleResults) {
      if (mod.reasons) reasons.push(...mod.reasons);
    }

    // Negative signals summary
    if (neg.totalPenalty > 0) {
      reasons.push(`Negative penalty applied: ${neg.totalPenalty.toFixed(1)} pts`);
    }

    // Formula breakdown
    reasons.push(
      `Formula: ${scores.educational.toFixed(0)}×0.40 edu + ${scores.topic.toFixed(0)}×0.35 topic + ${scores.intent.toFixed(0)}×0.15 intent - ${scores.entertainment.toFixed(0)}×0.40 ent - ${scores.negativePenalty.toFixed(0)}×0.50 neg = ${scores.final.toFixed(1)}`
    );

    return reasons;
  }

  /** Warms the L1 cache from storage on startup */
  async warmCache(): Promise<void> {
    await this.cache.warmFromStorage();
  }

  /** Clears L1 and optionally persistent storage (e.g. when topic or profile changes) */
  invalidateCache(clearStorage = false): void {
    if (clearStorage) {
      this.cache.invalidateAll().catch(() => {});
    } else {
      this.cache.invalidateMemory();
    }
  }
}
