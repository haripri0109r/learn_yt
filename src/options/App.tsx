import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  Download,
  Flame,
  GraduationCap,
  Info,
  Save,
  Shield,
  SlidersHorizontal,
  Target,
  ToggleLeft,
  ToggleRight,
  X,
} from 'lucide-react';
import { UserPrefs, SessionRecord, AnalyticsData, DailyStats } from '../types';
import { CAREER_PATH_PRESETS, CAREER_PATH_NAMES } from '../data/career-paths';

type SurfaceKey = 'filterHome' | 'filterSearch' | 'filterSidebar' | 'filterShorts';

const surfaceOptions: { key: SurfaceKey; label: string; desc: string }[] = [
  { key: 'filterHome', label: 'Home', desc: 'Filter the main YouTube feed.' },
  { key: 'filterSearch', label: 'Search', desc: 'Filter search results while researching.' },
  { key: 'filterSidebar', label: 'Watch Sidebar', desc: 'Filter recommendations beside videos.' },
  { key: 'filterShorts', label: 'Shorts', desc: 'Block the Shorts player while focusing.' },
];

function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count.toLocaleString()} ${count === 1 ? singular : plural}`;
}

function ToggleButton({
  checked,
  onChange,
  label,
  tone = 'blue',
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  tone?: 'blue' | 'red';
}) {
  const activeColor = tone === 'red' ? 'text-red-600' : 'text-blue-600';
  const inactiveColor = tone === 'red' ? 'text-red-300' : 'text-slate-300';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        tone === 'red' ? 'focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'
      }`}
    >
      {checked ? (
        <ToggleRight className={`h-11 w-11 ${activeColor}`} aria-hidden="true" />
      ) : (
        <ToggleLeft className={`h-11 w-11 ${inactiveColor}`} aria-hidden="true" />
      )}
    </button>
  );
}

function SectionHeader({
  icon,
  title,
  eyebrow,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  eyebrow?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-slate-100 text-slate-700">
        {icon}
      </div>
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{eyebrow}</p>
        )}
        <h2 className="text-xl font-bold text-slate-950">{title}</h2>
        {children && <div className="mt-1 text-sm leading-6 text-slate-600">{children}</div>}
      </div>
    </div>
  );
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${className}`}>
      {children}
    </section>
  );
}

export default function App() {
  const [prefs, setPrefs] = useState<UserPrefs>({
    alwaysOn: true,
    defaultTopic: '',
    defaultKeywords: [],
    careerPath: null,
    filterHome: true,
    filterSearch: true,
    filterSidebar: true,
    filterShorts: true,
  });
  const [topicInput, setTopicInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [history, setHistory] = useState<SessionRecord[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData>({ dailyStats: {} });
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    chrome.storage.local.get(['focustube_prefs', 'focustube_history', 'focustube_analytics'], (res) => {
      if (res.focustube_prefs) {
        const p = res.focustube_prefs as UserPrefs;
        p.defaultKeywords = p.defaultKeywords ?? [];
        setPrefs(p);
        setTopicInput(p.defaultTopic);
      }
      if (res.focustube_history) {
        setHistory(res.focustube_history as SessionRecord[]);
      }
      if (res.focustube_analytics) {
        setAnalytics(res.focustube_analytics as AnalyticsData);
      }
    });
  }, []);

  const handleChange = (key: keyof UserPrefs, val: UserPrefs[keyof UserPrefs]) => {
    setPrefs(p => ({ ...p, [key]: val }));
  };

  const handleRemoveKeyword = (kw: string) => {
    setPrefs(p => ({ ...p, defaultKeywords: p.defaultKeywords.filter(k => k !== kw) }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    const toSave = { ...prefs, defaultTopic: topicInput.trim() };

    if (toSave.defaultTopic && (toSave.defaultTopic !== prefs.defaultTopic || toSave.defaultKeywords.length === 0)) {
      const res = await chrome.runtime.sendMessage({ type: 'EXPAND_KEYWORDS', topic: toSave.defaultTopic });
      if (res?.keywords) {
        toSave.defaultKeywords = Array.from(new Set([...toSave.defaultKeywords, ...res.keywords]));
      }
    }

    await chrome.storage.local.set({ focustube_prefs: toSave });
    setPrefs(toSave);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleAddKeyword = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newKeyword.trim()) {
      const kw = newKeyword.trim().toLowerCase();
      if (!prefs.defaultKeywords.includes(kw)) {
        setPrefs(p => ({ ...p, defaultKeywords: [...p.defaultKeywords, kw] }));
      }
      setNewKeyword('');
    }
  };

  const handleCareerPathChange = async (path: string | null) => {
    const updated = { ...prefs, careerPath: path };
    setPrefs(updated);
    await chrome.storage.local.set({ focustube_prefs: updated });
  };

  const calculateStreak = (): number => {
    if (!history.length) return 0;
    const uniqueDates = Array.from(new Set(history.map(h => h.date))).sort().reverse();
    if (!uniqueDates.length) return 0;

    let streak = 0;
    const currentDate = new Date();
    const todayStr = currentDate.toLocaleDateString('en-CA');
    currentDate.setDate(currentDate.getDate() - 1);
    const yesterdayStr = currentDate.toLocaleDateString('en-CA');

    if (uniqueDates[0] !== todayStr && uniqueDates[0] !== yesterdayStr) {
      return 0;
    }

    let checkDateStr = uniqueDates[0];
    const checkDate = new Date(checkDateStr);

    for (let i = 0; i < uniqueDates.length; i++) {
      if (uniqueDates[i] === checkDateStr) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
        checkDateStr = checkDate.toLocaleDateString('en-CA');
      } else {
        break;
      }
    }
    return streak;
  };

  const handleDownloadCSV = () => {
    if (!history.length) return;
    const headers = ['Date,Topic,Duration (Seconds),Distractions Hidden'];
    const rows = history.map(h => `${h.date},"${h.topic.replace(/"/g, '""')}",${h.durationSeconds},${h.hiddenCount}`);
    const csvContent = headers.concat(rows).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'learnyt-history.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const today = new Date().toLocaleDateString('en-CA');
  const todayStats: DailyStats = (analytics.dailyStats || {})[today] || { allowed: 0, blocked: 0, shortsBlocked: 0, topics: {} };

  const focusScore = (todayStats.allowed + todayStats.blocked) > 0
    ? Math.round((todayStats.blocked / (todayStats.allowed + todayStats.blocked)) * 100)
    : 0;

  const getLast7Days = (): { date: string; label: string; stats: DailyStats }[] => {
    const days: { date: string; label: string; stats: DailyStats }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-CA');
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      days.push({
        date: dateStr,
        label,
        stats: (analytics.dailyStats || {})[dateStr] || { allowed: 0, blocked: 0, shortsBlocked: 0, topics: {} },
      });
    }
    return days;
  };

  const last7Days = getLast7Days();
  const maxBlocked = Math.max(...last7Days.map(d => d.stats.blocked), 1);

  const getTopicDistribution = (): { topic: string; count: number }[] => {
    const topicCounts: Record<string, number> = {};
    for (const day of Object.values(analytics.dailyStats || {}) as DailyStats[]) {
      for (const [topic, count] of Object.entries(day.topics || {})) {
        const val = count as number;
        topicCounts[topic] = (topicCounts[topic] || 0) + val;
      }
    }
    return Object.entries(topicCounts)
      .map(([topic, count]) => ({ topic, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  };

  const topicDistribution = getTopicDistribution();
  const maxTopicCount = Math.max(...topicDistribution.map(t => t.count), 1);
  const currentStreak = calculateStreak();
  const careerPresetKeywords = prefs.careerPath ? (CAREER_PATH_PRESETS[prefs.careerPath] || []) : [];
  const totalTodayVideos = todayStats.allowed + todayStats.blocked;

  const handleResetAnalytics = async () => {
    await chrome.storage.local.set({ focustube_analytics: { dailyStats: {} } });
    setAnalytics({ dailyStats: {} });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="border-b border-slate-200 bg-white">
        <header className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-white">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">LearnYT Options</h1>
              <p className="text-sm text-slate-600">Tune YouTube around what you want to learn.</p>
            </div>
          </div>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600">
            Local-first settings
          </div>
        </header>
      </div>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-6">
            <Card className="border-blue-200">
            <SectionHeader
              icon={<Target className="h-5 w-5" aria-hidden="true" />}
              title="Focus Topic"
              eyebrow="Primary setting"
            >
              Enter what you want to learn. LearnYT uses this topic to identify relevant YouTube content.
            </SectionHeader>

            <label htmlFor="focus-topic" className="mb-2 block text-sm font-semibold text-slate-800">
              What are you learning?
            </label>
            <input
              id="focus-topic"
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="e.g. DSA, Python, React"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <p className="mt-2 text-sm text-slate-500">
              Examples: DSA, Python, Machine Learning, React, Data Structures.
            </p>

            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">Generated Keywords</h3>
                  <p className="text-sm text-slate-600">
                    LearnYT automatically expands your topic into related learning keywords.
                  </p>
                </div>
                <span className="text-sm font-medium text-slate-500">
                  {pluralize(prefs.defaultKeywords.length, 'keyword')}
                </span>
              </div>

              <div className="mb-4 flex min-h-12 flex-wrap items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white p-3">
                {prefs.defaultKeywords.map(kw => (
                  <span key={kw} className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-sm font-medium text-blue-700">
                    {kw}
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyword(kw)}
                      className="ml-1 rounded-sm text-blue-500 transition hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      aria-label={`Remove ${kw}`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </span>
                ))}
                {prefs.defaultKeywords.length === 0 && (
                  <div className="text-sm text-slate-500">
                    <p className="font-medium text-slate-600">No keywords generated yet.</p>
                    <p>Enter a Focus Topic or choose a Career Path, then save your options.</p>
                  </div>
                )}
              </div>

              <label htmlFor="custom-keyword" className="mb-2 block text-sm font-semibold text-slate-800">
                Custom Keywords
              </label>
              <input
                id="custom-keyword"
                type="text"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyDown={handleAddKeyword}
                placeholder="Add keyword, press Enter"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-sm"
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              icon={<Briefcase className="h-5 w-5" aria-hidden="true" />}
              title="Career Path"
            >
              Career path keywords are added to your focus topic to improve filtering.
            </SectionHeader>

            <label htmlFor="career-path-select" className="mb-2 block text-sm font-semibold text-slate-800">
              Select a Career Path
            </label>
            <select
              id="career-path-select"
              value={prefs.careerPath || ''}
              onChange={(e) => handleCareerPathChange(e.target.value || null)}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">None</option>
              {CAREER_PATH_NAMES.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            <p className="mt-2 text-sm text-slate-500">
              Career Path supplements your Focus Topic. It does not replace what you type above.
            </p>

            {prefs.careerPath && careerPresetKeywords.length > 0 && (
              <div className="mt-5 rounded-lg border border-violet-200 bg-violet-50 p-4">
                <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-semibold text-violet-950">Career path keywords</h3>
                  <span className="text-sm font-medium text-violet-700">
                    {pluralize(careerPresetKeywords.length, 'keyword')}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {careerPresetKeywords.map(kw => (
                    <span key={kw} className="rounded-md border border-violet-200 bg-white px-2.5 py-1.5 text-sm font-medium text-violet-700">
                      {kw}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-violet-700">
                  These read-only keywords are applied at runtime and are not copied into Custom Keywords.
                </p>
              </div>
            )}
          </Card>

          <Card>
            <SectionHeader
              icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
              title="Filtering"
            >
              Choose when LearnYT filters YouTube and where it applies.
            </SectionHeader>

            <div className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-slate-900">Always-On Filtering</h3>
                  <p className="text-sm leading-6 text-slate-600">
                    Filter YouTube with your saved Focus Topic without starting a separate focus session.
                  </p>
                </div>
                <ToggleButton
                  checked={prefs.alwaysOn}
                  onChange={() => handleChange('alwaysOn', !prefs.alwaysOn)}
                  label="Toggle Always-On Filtering"
                />
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-3 font-semibold text-slate-900">Filter Surfaces</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {surfaceOptions.map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-4">
                    <div>
                      <p className="font-semibold text-slate-900">{label}</p>
                      <p className="text-sm leading-5 text-slate-600">{desc}</p>
                    </div>
                    <ToggleButton
                      checked={Boolean(prefs[key])}
                      onChange={() => handleChange(key, !prefs[key])}
                      label={`Toggle ${label} filtering`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeader
              icon={<Shield className="h-5 w-5" aria-hidden="true" />}
              title="Strict Learning Mode"
            >
              Only highly relevant videos are shown. Videos that don't strongly match your selected topic are hidden.
            </SectionHeader>

            <div className="flex items-center justify-between gap-4 rounded-lg border border-red-200 bg-red-50 p-4">
              <div>
                <p className="font-semibold text-red-950">Enable Strict Learning Mode</p>
                <p className="text-sm leading-6 text-red-700">
                  Best for exam preparation and deep-focus sessions.
                </p>
              </div>
              <ToggleButton
                checked={Boolean(prefs.strictMode)}
                onChange={() => handleChange('strictMode', !prefs.strictMode)}
                label="Toggle Strict Learning Mode"
                tone="red"
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              icon={<SlidersHorizontal className="h-5 w-5" aria-hidden="true" />}
              title="Recommendation Feedback"
            >
              LearnYT can help YouTube understand which recommendations you don't want. When enabled, LearnYT can suggest or trigger YouTube's native 'Not interested' control for distracting content.
            </SectionHeader>

            <div className="grid gap-3">
              {[
                {
                  id: 'off',
                  title: 'Off (Recommended)',
                  desc: 'LearnYT only filters content locally on your screen. Does not alter your YouTube account recommendations.',
                },
                {
                  id: 'suggest',
                  title: 'Suggest (Assisted Feedback)',
                  desc: 'When distracting content is identified, LearnYT shows a subtle action to send YouTube native feedback with your consent.',
                },
                {
                  id: 'auto',
                  title: 'Auto (Experimental)',
                  desc: 'Automatically applies YouTube native \'Not interested\' feedback to blocked entertainment cards on the home feed.',
                },
              ].map(opt => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
                    (prefs.recommendationFeedback ?? 'off') === opt.id
                      ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="recommendationFeedback"
                    value={opt.id}
                    checked={(prefs.recommendationFeedback ?? 'off') === opt.id}
                    onChange={() => handleChange('recommendationFeedback', opt.id as any)}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{opt.title}</p>
                    <p className="text-sm leading-5 text-slate-600">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </Card>

          <div>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-default disabled:opacity-75 sm:ml-auto sm:w-auto"
            >
              <Save className="h-5 w-5" aria-hidden="true" />
              {isSaving ? 'Saved' : 'Save Options'}
            </button>
          </div>
        </div>

        <aside className="space-y-6">
          <Card>
            <SectionHeader
              icon={<Flame className="h-5 w-5" aria-hidden="true" />}
              title="Focus History"
            >
              Based on completed focus sessions stored on this device.
            </SectionHeader>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-2xl font-bold text-slate-950">{history.length.toLocaleString()}</p>
                <p className="text-sm text-slate-600">{history.length === 1 ? 'session' : 'sessions'}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-2xl font-bold text-slate-950">{currentStreak.toLocaleString()}</p>
                <p className="text-sm text-slate-600">day streak</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              You have completed {pluralize(history.length, 'focus session')} so far.
            </p>
            <button
              type="button"
              onClick={handleDownloadCSV}
              disabled={history.length === 0}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Export CSV
            </button>
          </Card>

          <Card>
            <SectionHeader
              icon={<BarChart3 className="h-5 w-5" aria-hidden="true" />}
              title="Analytics"
            >
              Based on your tracked focus activity.
            </SectionHeader>

            <div className="grid gap-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-2xl font-bold text-emerald-800">{todayStats.allowed.toLocaleString()}</p>
                <p className="text-sm font-medium text-emerald-700">Videos Allowed</p>
                <p className="text-xs text-emerald-700">Shown today because they matched your focus context.</p>
              </div>
              <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                <p className="text-2xl font-bold text-red-800">{todayStats.blocked.toLocaleString()}</p>
                <p className="text-sm font-medium text-red-700">Videos Blocked</p>
                <p className="text-xs text-red-700">Hidden today by LearnYT filtering.</p>
              </div>
              <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4">
                <p className="text-2xl font-bold text-indigo-800">{focusScore}%</p>
                <p className="text-sm font-medium text-indigo-700">Focus Score</p>
                <p className="text-xs text-indigo-700">
                  Current formula: blocked videos divided by allowed plus blocked videos.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">Weekly Trend</h3>
                <span className="text-xs text-slate-500">{pluralize(totalTodayVideos, 'video')} tracked today</span>
              </div>
              <div className="flex h-32 items-end gap-2 rounded-lg bg-slate-50 p-3">
                {last7Days.map((day) => {
                  const height = day.stats.blocked > 0
                    ? Math.max((day.stats.blocked / maxBlocked) * 100, 4)
                    : 0;
                  const isToday = day.date === today;
                  return (
                    <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <span className="min-h-4 text-xs font-medium text-slate-500">
                        {day.stats.blocked > 0 ? day.stats.blocked : ''}
                      </span>
                      <div
                        className={`w-full rounded-t-sm ${isToday ? 'bg-indigo-600' : 'bg-indigo-200'}`}
                        style={{ height: `${height}%`, minHeight: day.stats.blocked > 0 ? '4px' : '0px' }}
                        title={`${day.label}: ${pluralize(day.stats.blocked, 'video')} blocked`}
                      />
                      <span className={`text-xs ${isToday ? 'font-bold text-indigo-700' : 'text-slate-500'}`}>
                        {day.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-600">
                <Target className="h-4 w-4" aria-hidden="true" />
                Topic Distribution
              </h3>
              {topicDistribution.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
                  <p className="font-medium text-slate-700">No topic data yet.</p>
                  <p>Start a focus session to see which topics LearnYT filters most often.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {topicDistribution.map(({ topic, count }) => (
                    <div key={topic}>
                      <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                        <span className="truncate font-medium text-slate-700" title={topic}>{topic}</span>
                        <span className="flex-none font-semibold text-slate-600">{pluralize(count, 'video')}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{ width: `${(count / maxTopicCount) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleResetAnalytics}
                className="text-sm font-medium text-slate-500 transition hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Reset Analytics
              </button>
            </div>
          </Card>

        </aside>
        </div>

        <Card>
          <SectionHeader
            icon={<Shield className="h-5 w-5" aria-hidden="true" />}
            title="Privacy"
          >
            LearnYT keeps focus data on your device and processes YouTube metadata locally for filtering.
          </SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-slate-700 shadow-sm">
                <Save className="h-4 w-4" />
              </div>
              <p className="text-sm leading-6 text-slate-600">Focus session data and analytics are stored locally with Chrome storage.</p>
            </div>
            <div className="flex flex-col gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-slate-700 shadow-sm">
                <Target className="h-4 w-4" />
              </div>
              <p className="text-sm leading-6 text-slate-600">Keyword generation happens inside the extension using bundled keyword data.</p>
            </div>
            <div className="flex flex-col gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-slate-700 shadow-sm">
                <Shield className="h-4 w-4" />
              </div>
              <p className="text-sm leading-6 text-slate-600">No remote analytics, third-party tracking, or general browser-history tracking is used.</p>
            </div>
            <div className="flex flex-col gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-slate-700 shadow-sm">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <p className="text-sm leading-6 text-slate-600">YouTube titles, channel names, and labels are processed locally to decide what to hide.</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-end border-t border-slate-100 pt-4">
            <a
              href="privacy-policy.html"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              View Full Privacy Policy
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </Card>
      </main>
    </div>
  );
}
