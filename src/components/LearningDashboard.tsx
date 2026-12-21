import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check, Flame } from 'lucide-react';
import { DASHBOARD_DATA, TRACK_MODULES } from '../data/englifyData';
import type { TimeframeKey, TrackKey } from '../data/englifyData';
import { Reveal } from './Reveal';

const TRACK_OPTIONS: { key: TrackKey; label: string }[] = [
  { key: 'everyday', label: 'Everyday Fluency' },
  { key: 'business', label: 'Business English' },
  { key: 'ielts', label: 'IELTS Prep' },
];

const TIMEFRAME_OPTIONS: { key: TimeframeKey; label: string }[] = [
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
  { key: 'all', label: 'All Time' },
];

export function LearningDashboard() {
  const [track, setTrack] = useState<TrackKey>('everyday');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('week');
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    (Object.keys(TRACK_MODULES) as TrackKey[]).forEach((t) => {
      TRACK_MODULES[t].forEach((m) => {
        initial[m.id] = m.defaultDone;
      });
    });
    return initial;
  });

  const snapshot = DASHBOARD_DATA[track][timeframe];
  const modules = TRACK_MODULES[track];

  const completedDelta = useMemo(() => {
    let delta = 0;
    modules.forEach((m) => {
      const current = !!completedIds[m.id];
      if (current !== m.defaultDone) {
        delta += current ? 4 : -4;
      }
    });
    return delta;
  }, [completedIds, modules]);

  const adjustedOverall = Math.max(
    0,
    Math.min(100, snapshot.overallProgress + completedDelta)
  );

  const toggleModule = (id: string) => {
    setCompletedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const skillRows = [
    { label: 'Grammar', value: snapshot.skills.grammar },
    { label: 'Vocabulary', value: snapshot.skills.vocabulary },
    { label: 'Speaking', value: snapshot.skills.speaking },
    { label: 'Reading', value: snapshot.skills.reading },
  ];

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (adjustedOverall / 100) * ringCircumference;

  return (
    <section id="courses" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7655F7] mb-3">
              Interactive Learning Dashboard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#17152B] leading-[1.15]">
              Track Every Skill in One Clear View
            </h2>
            <p className="text-base sm:text-lg text-[#5B5875] mt-4">
              Switch course tracks, compare timeframes, and mark lessons complete
              to see your live mastery metrics respond.
            </p>
          </div>

          {/* Track Switcher */}
          <div
            role="tablist"
            aria-label="Course tracks"
            className="flex items-center gap-1 p-1.5 rounded-2xl bg-[#F4F1FF] self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {TRACK_OPTIONS.map((opt) => {
              const active = track === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTrack(opt.key)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#17152B] shadow-[0_4px_12px_-4px_rgba(23,21,43,0.14)]'
                      : 'text-[#5B5875] hover:text-[#17152B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Large Dashboard Frame */}
        <Reveal delay={0.08}>
          <div className="rounded-[28px] border border-[#E6E0F8] bg-[#FAF9FE] p-5 sm:p-8 lg:p-10 shadow-[0_32px_70px_-30px_rgba(23,21,43,0.18)]">
            {/* Dashboard Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#EAE5F8]">
              <div>
                <p className="text-xs font-medium text-[#5B5875]">
                  Active Curriculum
                </p>
                <h3 className="font-display text-xl font-bold text-[#17152B] mt-0.5">
                  {snapshot.label}
                </h3>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#17152B]">
                  <Flame className="w-4 h-4 text-[#7655F7]" />
                  <span className="tabular-nums">
                    {snapshot.streakDays}-day streak
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Timeframe"
                  className="flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E6E0F8]"
                >
                  {TIMEFRAME_OPTIONS.map((opt) => {
                    const active = timeframe === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTimeframe(opt.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#7655F7] text-white'
                            : 'text-[#5B5875] hover:text-[#17152B]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Dashboard Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-7">
              {/* Left Column: Overall Progress + Skill Breakdown */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Overall Progress + Summary KPIs */}
                <div className="rounded-2xl bg-white border border-[#EAE5F8] p-6 flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative w-32 h-32 shrink-0">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 132 132">
                      <circle
                        cx="66"
                        cy="66"
                        r={ringRadius}
                        fill="none"
                        stroke="#EFEBF9"
                        strokeWidth="11"
                      />
                      <circle
                        cx="66"
                        cy="66"
                        r={ringRadius}
                        fill="none"
                        stroke="url(#dashRingGrad)"
                        strokeWidth="11"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-[stroke-dashoffset] duration-500 ease-out"
                      />
                      <defs>
                        <linearGradient id="dashRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7655F7" />
                          <stop offset="100%" stopColor="#9B82FA" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-3xl font-extrabold text-[#17152B] tabular-nums leading-none">
                        {adjustedOverall}%
                      </span>
                      <span className="text-[11px] font-medium text-[#5B5875] mt-1">
                        Overall
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-1 gap-4 w-full">
                    <div>
                      <p className="text-xs text-[#5B5875]">Study Time</p>
                      <p className="font-display text-xl font-bold text-[#17152B] tabular-nums mt-0.5">
                        {snapshot.totalHours}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5B5875]">Words Mastered</p>
                      <p className="font-display text-xl font-bold text-[#17152B] tabular-nums mt-0.5">
                        {snapshot.wordsMastered.toLocaleString()}
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-xs text-[#5B5875]">Exercise Accuracy</p>
                      <p className="font-display text-xl font-bold text-[#7655F7] tabular-nums mt-0.5">
                        {snapshot.avgAccuracy}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skill Breakdown */}
                <div className="rounded-2xl bg-white border border-[#EAE5F8] p-6 space-y-4">
                  <h4 className="font-display text-base font-bold text-[#17152B]">
                    Skill Mastery
                  </h4>
                  <div className="space-y-4">
                    {skillRows.map((skill) => (
                      <div key={skill.label}>
                        <div className="flex items-center justify-between text-sm mb-1.5">
                          <span className="font-medium text-[#17152B]">
                            {skill.label}
                          </span>
                          <span className="font-semibold text-[#5B5875] tabular-nums">
                            {skill.value}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#EFEBF9] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#7655F7] to-[#9B82FA] transition-transform duration-500 ease-out"
                            style={{
                              transform: `scaleX(${skill.value / 100})`,
                              transformOrigin: 'left',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Weekly Activity Chart + Lesson Checklist */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {/* Activity Chart Card */}
                <div className="rounded-2xl bg-white border border-[#EAE5F8] p-6">
                  <div className="flex items-baseline justify-between mb-6">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#17152B]">
                        Weekly Activity
                      </h4>
                      <p className="text-xs text-[#5B5875] mt-0.5">
                        Focused minutes logged across lessons and speaking drills
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#7655F7] tabular-nums">
                      {timeframe === 'week'
                        ? 'Daily view'
                        : timeframe === 'month'
                        ? 'Weekly totals'
                        : 'Monthly totals'}
                    </span>
                  </div>

                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={snapshot.activity}
                        margin={{ top: 8, right: 6, left: -20, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#EFEBF9"
                        />
                        <XAxis
                          dataKey="day"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#5B5875', fontSize: 12 }}
                          dy={8}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#8B88A3', fontSize: 12 }}
                        />
                        <Tooltip
                          cursor={{ fill: '#F4F1FF' }}
                          contentStyle={{
                            backgroundColor: '#17152B',
                            border: 'none',
                            borderRadius: '12px',
                            color: '#FFFFFF',
                            fontSize: '12px',
                            padding: '10px 14px',
                            boxShadow: '0 12px 24px -8px rgba(23,21,43,0.4)',
                          }}
                          itemStyle={{ color: '#FFFFFF' }}
                          labelStyle={{
                            color: '#B5A3FC',
                            fontWeight: 600,
                            marginBottom: '2px',
                          }}
                          formatter={(value) => [`${value} min`, 'Practice']}
                        />
                        <Bar
                          dataKey="minutes"
                          fill="#7655F7"
                          radius={[8, 8, 4, 4]}
                          maxBarSize={44}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Interactive Module Checklist */}
                <div className="rounded-2xl bg-white border border-[#EAE5F8] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-display text-base font-bold text-[#17152B]">
                      Current Track Lessons
                    </h4>
                    <span className="text-xs text-[#5B5875]">
                      Click to toggle progress
                    </span>
                  </div>

                  <div className="divide-y divide-[#F0ECFA]">
                    {modules.map((mod) => {
                      const done = !!completedIds[mod.id];
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => toggleModule(mod.id)}
                          className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left group hover:opacity-90 transition-opacity"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                                done
                                  ? 'bg-[#7655F7] border-[#7655F7] text-white'
                                  : 'bg-white border-[#D6CFE9] text-transparent group-hover:border-[#7655F7]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <div className="min-w-0">
                              <p
                                className={`text-sm font-semibold truncate transition-colors ${
                                  done
                                    ? 'text-[#5B5875] line-through'
                                    : 'text-[#17152B]'
                                }`}
                              >
                                {mod.title}
                              </p>
                              <p className="text-xs text-[#7D7996] mt-0.5">
                                {mod.type}
                                <span aria-hidden="true" className="mx-1.5">
                                  ·
                                </span>
                                <span className="tabular-nums">{mod.duration}</span>
                              </p>
                            </div>
                          </div>
                          <span
                            className={`text-xs font-semibold shrink-0 ${
                              done ? 'text-[#7655F7]' : 'text-[#8B88A3]'
                            }`}
                          >
                            {done ? 'Done' : 'Start'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
