import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../data/englifyData';
import type { PricingPlan } from '../data/englifyData';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan, billing: 'monthly' | 'annual') => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-[#7655F7] mb-3">
            Simple Pricing
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#17152B] leading-[1.15]">
            Choose Your Learning Plan
          </h2>
          <p className="text-base sm:text-lg text-[#5B5875] mt-4">
            Start free and upgrade whenever you are ready for unlimited speaking
            practice and deeper progress insights.
          </p>

          {/* Interactive Billing Segmented Switch */}
          <div className="mt-8 inline-flex items-center gap-1 p-1.5 rounded-2xl bg-[#F4F1FF]">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap ${
                billing === 'monthly'
                  ? 'bg-white text-[#17152B] shadow-[0_4px_12px_-4px_rgba(23,21,43,0.14)]'
                  : 'text-[#5B5875] hover:text-[#17152B]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap ${
                billing === 'annual'
                  ? 'bg-white text-[#17152B] shadow-[0_4px_12px_-4px_rgba(23,21,43,0.14)]'
                  : 'text-[#5B5875] hover:text-[#17152B]'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const price =
              billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isPopular = !!plan.popular;

            return (
              <Reveal key={plan.id} delay={idx * 0.08} className="flex">
                <div
                  className={`relative w-full rounded-[26px] p-8 flex flex-col justify-between transition-all duration-200 ${
                    isPopular
                      ? 'bg-[#17152B] text-white border-2 border-[#7655F7] shadow-[0_30px_65px_-25px_rgba(118,85,247,0.45)] lg:-translate-y-2'
                      : 'bg-white text-[#17152B] border border-[#E6E0F8] hover:border-[#7655F7]/45 hover:shadow-[0_20px_44px_-24px_rgba(118,85,247,0.22)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className={`font-display text-lg font-extrabold tracking-wide ${
                          isPopular ? 'text-white' : 'text-[#17152B]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {isPopular && (
                        <span className="text-xs font-semibold text-[#C8BCFD]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-sm mt-2.5 leading-relaxed ${
                        isPopular ? 'text-white/75' : 'text-[#5B5875]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-7 pb-7 border-b border-current/10 flex items-baseline gap-1.5">
                      <span className="font-display text-5xl font-extrabold tracking-tight tabular-nums">
                        ${price}
                      </span>
                      <span
                        className={`text-sm ${
                          isPopular ? 'text-white/65' : 'text-[#5B5875]'
                        }`}
                      >
                        {price === 0 ? 'forever' : '/ month'}
                      </span>
                    </div>

                    <ul className="mt-7 space-y-4">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-[15px]"
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                              isPopular
                                ? 'bg-[#7655F7] text-white'
                                : 'bg-[#F4F1FF] text-[#7655F7]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span
                            className={
                              isPopular ? 'text-white/90' : 'text-[#17152B]'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan, billing)}
                    className={`mt-9 w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isPopular
                        ? 'text-white bg-gradient-to-r from-[#7655F7] to-[#947BFA] shadow-[0_12px_28px_-8px_rgba(118,85,247,0.7)] hover:shadow-[0_16px_32px_-8px_rgba(118,85,247,0.85)] hover:-translate-y-0.5'
                        : 'text-[#17152B] bg-[#F4F1FF] hover:bg-[#7655F7] hover:text-white'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
