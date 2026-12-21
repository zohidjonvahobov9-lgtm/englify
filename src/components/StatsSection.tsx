import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { STATS } from '../data/englifyData';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setValue(target);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#17152B] py-20 lg:py-24 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(118,85,247,0.24),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(148,123,250,0.14),transparent_50%)]"
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`pt-8 first:pt-0 sm:pt-0 ${
                idx > 0 ? 'lg:pl-8' : ''
              }`}
            >
              <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-none">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <h3 className="font-display text-base font-semibold text-[#C8BCFD] mt-3">
                {stat.label}
              </h3>
              <p className="text-sm text-white/65 mt-1.5 leading-relaxed">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
