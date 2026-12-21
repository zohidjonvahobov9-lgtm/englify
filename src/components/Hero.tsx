import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Mic,
  Trophy,
  Volume2,
} from 'lucide-react';

interface HeroProps {
  onStartLearning: () => void;
}

const WEEK_DAYS = [
  { day: 'M', done: true, mins: 22 },
  { day: 'T', done: true, mins: 18 },
  { day: 'W', done: true, mins: 30 },
  { day: 'T', done: true, mins: 25 },
  { day: 'F', done: true, mins: 20 },
  { day: 'S', done: true, mins: 34 },
  { day: 'S', done: false, mins: 12 },
];

export function Hero({ onStartLearning }: HeroProps) {
  const [selectedDay, setSelectedDay] = useState(5);
  const dailyPct = 82;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (dailyPct / 100) * circumference;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F1FF]/70 via-white to-white pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Ambient soft background gradient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(118,85,247,0.16),rgba(118,85,247,0.04)_52%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(148,123,250,0.16),transparent_68%)] blur-2xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7 max-w-xl"
          >
            <p className="text-sm font-semibold tracking-wide text-[#7655F7]">
              Modern English Learning Platform
            </p>

            <h1 className="font-display font-extrabold tracking-tight text-[#17152B] text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.08]">
              Your English Journey{' '}
              <span className="bg-gradient-to-r from-[#7655F7] via-[#8B6DF8] to-[#5E3CE8] bg-clip-text text-transparent">
                Starts Here.
              </span>
            </h1>

            <p className="text-lg sm:text-[19px] leading-relaxed text-[#5B5875]">
              Learn English smarter, speak confidently, and achieve your goals
              with Englify.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-gradient-to-r from-[#7655F7] to-[#947BFA] shadow-[0_14px_30px_-10px_rgba(118,85,247,0.65)] hover:shadow-[0_18px_36px_-10px_rgba(118,85,247,0.75)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#features"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-[15px] font-semibold text-[#17152B] bg-white border border-[#DED8F4] hover:border-[#7655F7]/50 hover:bg-[#F4F1FF]/50 transition-all duration-200 whitespace-nowrap"
              >
                Explore Features
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5B5875]">
              <span>CEFR A1–C1</span>
              <span aria-hidden="true" className="text-[#C7BFEF]">
                ·
              </span>
              <span>AI Speaking Practice</span>
              <span aria-hidden="true" className="text-[#C7BFEF]">
                ·
              </span>
              <span>15 min daily goals</span>
            </div>
          </motion.div>

          {/* Right Dashboard Mockup Column */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative lg:pl-4"
          >
            {/* Floating Card Top-Left */}
            <div className="hidden sm:flex items-center gap-3 glass-surface animate-float-slow rounded-2xl border border-[#E6E0F8] shadow-[0_18px_40px_-14px_rgba(23,21,43,0.16)] px-4 py-3 absolute -top-6 -left-3 xl:-left-8 z-20">
              <div className="w-9 h-9 rounded-xl bg-[#F4F1FF] text-[#7655F7] flex items-center justify-center shrink-0">
                <Mic className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#17152B] leading-tight">
                  AI Speaking Feedback
                </p>
                <p className="text-[11px] text-[#5B5875] mt-0.5">
                  Pronunciation · 94% clear
                </p>
              </div>
            </div>

            {/* Floating Card Bottom-Right */}
            <div className="hidden sm:flex items-center gap-3 glass-surface animate-float-slow-alt rounded-2xl border border-[#E6E0F8] shadow-[0_18px_40px_-14px_rgba(23,21,43,0.16)] px-4 py-3 absolute -bottom-6 -right-2 xl:-right-6 z-20">
              <div className="w-9 h-9 rounded-xl bg-[#17152B] text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#A793FA]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#17152B] leading-tight">
                  Lesson Completed
                </p>
                <p className="text-[11px] text-[#5B5875] mt-0.5 tabular-nums">
                  +24 words added today
                </p>
              </div>
            </div>

            {/* Main Dashboard Mockup Card */}
            <div className="relative rounded-[28px] bg-white border border-[#E6E0F8] shadow-[0_32px_70px_-24px_rgba(23,21,43,0.2)] p-6 sm:p-7">
              {/* Mockup Top Row */}
              <div className="flex items-center justify-between pb-5 border-b border-[#F0ECFA]">
                <div>
                  <p className="text-xs font-medium text-[#5B5875]">
                    Welcome back, Sarah
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#17152B] mt-0.5">
                    Upper Intermediate · B2
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#17152B] bg-[#F4F1FF] px-3 py-1.5 rounded-xl tabular-nums">
                  <Flame className="w-4 h-4 text-[#7655F7]" />
                  <span>18 days</span>
                </div>
              </div>

              {/* Daily Progress + Vocabulary Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                {/* Daily Learning Progress Ring */}
                <div className="rounded-2xl bg-[#F8F6FF] p-4 flex items-center gap-4">
                  <div className="relative w-20 h-20 shrink-0">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#E5DDFB"
                        strokeWidth="7"
                      />
                      <motion.circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="url(#heroProgressGrad)"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <defs>
                        <linearGradient id="heroProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7655F7" />
                          <stop offset="100%" stopColor="#9B82FA" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display text-lg font-bold text-[#17152B] tabular-nums">
                        {dailyPct}%
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5B5875]">
                      Daily Progress
                    </p>
                    <p className="font-display text-base font-bold text-[#17152B] mt-0.5 tabular-nums">
                      24 / 30 min
                    </p>
                    <p className="text-[11px] text-[#7655F7] font-medium mt-1">
                      6 min to daily goal
                    </p>
                  </div>
                </div>

                {/* Vocabulary Statistics */}
                <div className="rounded-2xl bg-[#17152B] text-white p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white/70">
                      Vocabulary
                    </span>
                    <BookOpen className="w-4 h-4 text-[#A793FA]" />
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-2xl font-bold tabular-nums leading-none">
                      1,420
                    </p>
                    <p className="text-xs text-white/75 mt-1.5 tabular-nums">
                      +128 mastered this month
                    </p>
                  </div>
                </div>
              </div>

              {/* Speaking Progress Bar */}
              <div className="mt-4 rounded-2xl border border-[#ECE7FA] p-4">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-[#7655F7]" />
                    <span className="text-sm font-semibold text-[#17152B]">
                      Speaking Progress
                    </span>
                  </div>
                  <span className="text-sm font-bold text-[#7655F7] tabular-nums">
                    78%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#EFEBF9] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 0.78 }}
                    transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#7655F7] to-[#9B82FA]"
                  />
                </div>
                <p className="text-xs text-[#5B5875] mt-2">
                  Next session: Client presentation Q&A · 8 min
                </p>
              </div>

              {/* Weekly Streak Interactive Strip */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#17152B]">
                    Weekly Learning Streak
                  </span>
                  <span className="text-xs text-[#5B5875] tabular-nums">
                    {WEEK_DAYS[selectedDay].mins} min logged
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {WEEK_DAYS.map((item, idx) => {
                    const isSelected = selectedDay === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedDay(idx)}
                        className={`flex flex-col items-center gap-1.5 py-2 rounded-xl transition-all duration-150 ${
                          isSelected
                            ? 'bg-[#7655F7] text-white shadow-[0_6px_14px_-4px_rgba(118,85,247,0.5)]'
                            : item.done
                            ? 'bg-[#F4F1FF] text-[#17152B] hover:bg-[#EAE3FE]'
                            : 'bg-[#F7F6FA] text-[#8B88A3] hover:bg-[#EFEBF9]'
                        }`}
                      >
                        <span className="text-[11px] font-semibold">
                          {item.day}
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected
                              ? 'bg-white'
                              : item.done
                              ? 'bg-[#7655F7]'
                              : 'bg-[#D6D1E8]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Achievement Badges Row */}
              <div className="mt-5 pt-4 border-t border-[#F0ECFA] flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#5B5875]">
                  Achievement Badges
                </span>
                <div className="flex items-center gap-2">
                  <div
                    title="14-Day Streak"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F4F1FF] text-[#17152B] text-[11px] font-semibold"
                  >
                    <Flame className="w-3.5 h-3.5 text-[#7655F7]" />
                    <span>Streak</span>
                  </div>
                  <div
                    title="1,000 Words Mastered"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F4F1FF] text-[#17152B] text-[11px] font-semibold"
                  >
                    <Award className="w-3.5 h-3.5 text-[#7655F7]" />
                    <span>Lexicon</span>
                  </div>
                  <div
                    title="Top 10% Battle Rank"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F4F1FF] text-[#17152B] text-[11px] font-semibold"
                  >
                    <Trophy className="w-3.5 h-3.5 text-[#7655F7]" />
                    <span>League</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
