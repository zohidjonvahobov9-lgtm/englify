import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinalCtaProps {
  onStartFree: () => void;
}

export function FinalCta({ onStartFree }: FinalCtaProps) {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#17152B] via-[#261F4D] to-[#4A32A8] animate-gradient-flow px-7 py-16 sm:px-14 sm:py-20 text-center text-white shadow-[0_32px_70px_-28px_rgba(23,21,43,0.55)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#7655F7]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-[#9B82FA]/25 blur-3xl"
            />

            <div className="relative max-w-2xl mx-auto">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight leading-[1.1]">
                Your Future Sounds Better in English.
              </h2>
              <p className="text-base sm:text-lg text-white/80 mt-5 leading-relaxed">
                Start your English learning journey today with Englify.
              </p>

              <div className="mt-9 flex justify-center">
                <button
                  type="button"
                  onClick={onStartFree}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-[15px] font-semibold text-[#17152B] bg-white hover:bg-[#F4F1FF] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                >
                  Start Learning for Free
                  <ArrowRight className="w-4 h-4 text-[#7655F7]" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
