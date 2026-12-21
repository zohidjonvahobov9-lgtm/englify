import { useState } from 'react';
import { CEFR_LEVELS, STEPS } from '../data/englifyData';
import { Reveal } from './Reveal';

export function HowItWorks() {
  const [selectedLevel, setSelectedLevel] = useState('B1');
  const activeInfo =
    CEFR_LEVELS.find((lvl) => lvl.code === selectedLevel) ?? CEFR_LEVELS[2];

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#F8F6FF] border-y border-[#ECE7FA]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-[#7655F7] mb-3">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#17152B] leading-[1.15]">
            Start Learning in 3 Simple Steps
          </h2>
          <p className="text-base sm:text-lg text-[#5B5875] mt-4">
            A calm, clear path from your first account sign-up to fluent daily
            conversations.
          </p>
        </Reveal>

        {/* Horizontal Timeline Layout */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] h-[2px] bg-gradient-to-r from-[#DCD4F9] via-[#7655F7] to-[#DCD4F9]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.08} className="relative">
                <div className="flex flex-col items-start md:items-center md:text-center">
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border border-[#DED7F7] shadow-[0_12px_28px_-12px_rgba(118,85,247,0.35)] flex items-center justify-center mb-6">
                    <span className="font-display text-xl font-extrabold text-[#7655F7] tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#17152B] tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#5B5875] max-w-sm">
                    {step.description}
                  </p>

                  <p className="mt-4 text-xs font-medium text-[#7655F7]">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Interactive Level Selector Band */}
        <Reveal delay={0.18} className="mt-16">
          <div className="rounded-[24px] bg-white border border-[#E6E0F8] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1.5 max-w-md">
              <p className="text-xs font-semibold text-[#7655F7]">
                Explore Your Starting Level
              </p>
              <h3 className="font-display text-lg font-bold text-[#17152B]">
                {activeInfo.code} · {activeInfo.label}
              </h3>
              <p className="text-sm text-[#5B5875] leading-relaxed">
                {activeInfo.focus}{' '}
                <span className="text-[#17152B] font-medium tabular-nums">
                  Suggested pace: {activeInfo.weeklyHours}.
                </span>
              </p>
            </div>

            <div
              role="tablist"
              aria-label="CEFR English Levels"
              className="flex items-center gap-1.5 p-1.5 bg-[#F4F1FF] rounded-2xl overflow-x-auto shrink-0"
            >
              {CEFR_LEVELS.map((lvl) => {
                const active = lvl.code === selectedLevel;
                return (
                  <button
                    key={lvl.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedLevel(lvl.code)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#7655F7] text-white shadow-[0_6px_16px_-6px_rgba(118,85,247,0.6)]'
                        : 'text-[#5B5875] hover:text-[#17152B] hover:bg-white/60'
                    }`}
                  >
                    {lvl.code}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
