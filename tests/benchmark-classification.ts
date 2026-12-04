import { shouldHide } from '../src/lib/should-hide';
import { ENTERTAINMENT_DATASET_1000, EDUCATIONAL_DATASET_200, BenchmarkVideoItem } from './fixtures/benchmark-dataset';
import { isShortsUrl } from '../src/content/filters/shorts';

interface BenchmarkReport {
  entertainmentTotal: number;
  entertainmentBlockedAlwaysOn: number;
  entertainmentBlockRateAlwaysOn: number;
  entertainmentBlockedFocus: number;
  entertainmentBlockRateFocus: number;
  educationalTotal: number;
  educationalAllowedFocus: number;
  educationalRetentionRateFocus: number;
  educationalAllowedAlwaysOn: number;
  educationalRetentionRateAlwaysOn: number;
  shortsTestsTotal: number;
  shortsBlockedTotal: number;
  shortsBlockRate: number;
  failures: {
    entertainmentMisses: { title: string; channel: string; category: string }[];
    educationalFalsePositives: { title: string; channel: string; category: string }[];
  };
}

export function runBenchmark(): BenchmarkReport {
  console.log('================================================================');
  console.log('   LearnYT Classification & Blocker Benchmark Suite (v1.2.0)   ');
  console.log('================================================================\n');

  // 1. Test 1000+ Entertainment Entries
  let entBlockedAlwaysOn = 0;
  let entBlockedFocus = 0;
  const entMisses: { title: string; channel: string; category: string }[] = [];
  const categoryStats: Record<string, { total: number; blocked: number }> = {};

  for (const item of ENTERTAINMENT_DATASET_1000) {
    if (!categoryStats[item.category]) {
      categoryStats[item.category] = { total: 0, blocked: 0 };
    }
    categoryStats[item.category].total++;

    // Test in Always-On mode (no topic set)
    const hiddenAlwaysOn = shouldHide(item.title, item.channel, `${item.title} by ${item.channel}`, [], false, item.description);
    if (hiddenAlwaysOn) {
      entBlockedAlwaysOn++;
      categoryStats[item.category].blocked++;
    } else {
      entMisses.push({ title: item.title, channel: item.channel, category: item.category });
    }

    // Test in Focus Session mode (topic = "DSA")
    const hiddenFocus = shouldHide(item.title, item.channel, `${item.title} by ${item.channel}`, ['DSA', 'algorithms', 'leetcode'], false, item.description);
    if (hiddenFocus) {
      entBlockedFocus++;
    }
  }

  // 2. Test 200+ Educational Entries
  let eduAllowedFocus = 0;
  let eduAllowedAlwaysOn = 0;
  const eduFalsePositives: { title: string; channel: string; category: string }[] = [];
  const eduCategoryStats: Record<string, { total: number; allowed: number }> = {};

  for (const item of EDUCATIONAL_DATASET_200) {
    if (!eduCategoryStats[item.category]) {
      eduCategoryStats[item.category] = { total: 0, allowed: 0 };
    }
    eduCategoryStats[item.category].total++;

    const topicKws = item.topic ? [item.topic, item.topic.toLowerCase()] : ['computer science'];

    // Test in Focus Session mode with topic
    const hiddenFocus = shouldHide(item.title, item.channel, `${item.title} by ${item.channel}`, topicKws, false, item.description);
    if (!hiddenFocus) {
      eduAllowedFocus++;
      eduCategoryStats[item.category].allowed++;
    } else {
      eduFalsePositives.push({ title: item.title, channel: item.channel, category: item.category });
    }

    // Test in Always-On mode (no topic, general learning)
    const hiddenAlwaysOn = shouldHide(item.title, item.channel, `${item.title} by ${item.channel}`, [], false, item.description);
    if (!hiddenAlwaysOn) {
      eduAllowedAlwaysOn++;
    }
  }

  // 3. Test Shorts 100% Ban
  const sampleShortsUrls = [
    'https://www.youtube.com/shorts/5xirhMw6zUk',
    'https://www.youtube.com/shorts/dQw4w9WgXcQ',
    'https://www.youtube.com/shorts/educational123',
    'https://www.youtube.com/shorts/dsa_algorithms_in_60s',
    'https://www.youtube.com/shorts/math_derivative_trick',
    '/shorts/12345678901',
    '/shorts/abcdefghijk',
  ];

  let shortsBlocked = 0;
  for (const url of sampleShortsUrls) {
    if (isShortsUrl(url)) {
      shortsBlocked++;
    }
  }

  const entTotal = ENTERTAINMENT_DATASET_1000.length;
  const eduTotal = EDUCATIONAL_DATASET_200.length;
  const shortsTotal = sampleShortsUrls.length;

  const entRateAlwaysOn = (entBlockedAlwaysOn / entTotal) * 100;
  const entRateFocus = (entBlockedFocus / entTotal) * 100;
  const eduRateFocus = (eduAllowedFocus / eduTotal) * 100;
  const eduRateAlwaysOn = (eduAllowedAlwaysOn / eduTotal) * 100;
  const shortsRate = (shortsBlocked / shortsTotal) * 100;

  console.log(`[ENTERTAINMENT CLASSIFICATION RESULTS]`);
  console.log(`Total Entertainment Videos Evaluated: ${entTotal}`);
  console.log(`Always-On Mode Blocked: ${entBlockedAlwaysOn}/${entTotal} (${entRateAlwaysOn.toFixed(2)}%) [Target >= 98.0%]`);
  console.log(`Focus Mode Blocked:     ${entBlockedFocus}/${entTotal} (${entRateFocus.toFixed(2)}%)\n`);

  console.log('Category Breakdown (Always-On):');
  for (const [cat, stats] of Object.entries(categoryStats)) {
    const rate = (stats.blocked / stats.total) * 100;
    console.log(`  - ${cat.padEnd(20)}: ${stats.blocked}/${stats.total} (${rate.toFixed(1)}%)`);
  }

  console.log(`\n[EDUCATIONAL RETENTION RESULTS]`);
  console.log(`Total Educational Videos Evaluated: ${eduTotal}`);
  console.log(`Focus Mode Allowed:     ${eduAllowedFocus}/${eduTotal} (${eduRateFocus.toFixed(2)}%) [Target >= 96.0%]`);
  console.log(`Always-On Mode Allowed: ${eduAllowedAlwaysOn}/${eduTotal} (${eduRateAlwaysOn.toFixed(2)}%)\n`);

  console.log('Category Breakdown (Focus Mode):');
  for (const [cat, stats] of Object.entries(eduCategoryStats)) {
    const rate = (stats.allowed / stats.total) * 100;
    console.log(`  - ${cat.padEnd(25)}: ${stats.allowed}/${stats.total} (${rate.toFixed(1)}%)`);
  }

  console.log(`\n[SHORTS 100% UNCONDITIONAL BAN RESULTS]`);
  console.log(`Shorts URLs Evaluated:  ${shortsTotal}`);
  console.log(`Shorts Blocked:         ${shortsBlocked}/${shortsTotal} (${shortsRate.toFixed(1)}%) [Target = 100.0%]\n`);

  if (entMisses.length > 0) {
    console.log(`Sample Entertainment Misses (${entMisses.length} total):`);
    entMisses.slice(0, 10).forEach(m => console.log(`  - [${m.category}] ${m.title} (${m.channel})`));
  }

  if (eduFalsePositives.length > 0) {
    console.log(`\nSample Educational False Positives (${eduFalsePositives.length} total):`);
    eduFalsePositives.slice(0, 10).forEach(m => console.log(`  - [${m.category}] ${m.title} (${m.channel})`));
  }

  console.log('================================================================\n');

  return {
    entertainmentTotal: entTotal,
    entertainmentBlockedAlwaysOn: entBlockedAlwaysOn,
    entertainmentBlockRateAlwaysOn: entRateAlwaysOn,
    entertainmentBlockedFocus: entBlockedFocus,
    entertainmentBlockRateFocus: entRateFocus,
    educationalTotal: eduTotal,
    educationalAllowedFocus: eduAllowedFocus,
    educationalRetentionRateFocus: eduRateFocus,
    educationalAllowedAlwaysOn: eduAllowedAlwaysOn,
    educationalRetentionRateAlwaysOn: eduRateAlwaysOn,
    shortsTestsTotal: shortsTotal,
    shortsBlockedTotal: shortsBlocked,
    shortsBlockRate: shortsRate,
    failures: {
      entertainmentMisses: entMisses,
      educationalFalsePositives: eduFalsePositives,
    },
  };
}

if (process.argv[1]?.endsWith('benchmark-classification.ts')) {
  const report = runBenchmark();
  const pass = report.entertainmentBlockRateAlwaysOn >= 98.0 && report.educationalRetentionRateFocus >= 96.0 && report.shortsBlockRate === 100;
  if (!pass) {
    console.error('FAILED: Did not meet target benchmark thresholds.');
    process.exit(1);
  } else {
    console.log('PASSED: All benchmark thresholds exceeded!');
  }
}
