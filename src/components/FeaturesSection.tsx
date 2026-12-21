import {
  ArrowUpRight,
  BookOpen,
  Headphones,
  Mic,
  PenTool,
  PlaySquare,
  Swords,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FEATURES } from '../data/englifyData';
import type { FeatureId, FeatureItem } from '../data/englifyData';
import { Reveal } from './Reveal';

interface FeaturesSectionProps {
  onSelectFeature: (feature: FeatureItem) => void;
}

const ICON_MAP: Record<FeatureId, LucideIcon> = {
  video: PlaySquare,
  'ai-speaking': Mic,
  grammar: PenTool,
  vocabulary: BookOpen,
  reading: Headphones,
  battle: Swords,
};

export function FeaturesSection({ onSelectFeature }: FeaturesSectionProps) {
  return (
    <section id="features" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#7655F7] mb-3">
            Platform Features
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#17152B] leading-[1.15]">
            Everything You Need to Master English
          </h2>
          <p className="text-base sm:text-lg text-[#5B5875] mt-4 leading-relaxed">
            Six focused learning studios designed to work together so every
            minute of practice builds real listening, speaking, and writing
            confidence.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = ICON_MAP[feature.id];
            const isHighlighted = feature.id === 'ai-speaking';

            return (
              <Reveal key={feature.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => onSelectFeature(feature)}
                  className={`group text-left w-full h-full rounded-[24px] p-7 border transition-all duration-200 flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-[#17152B] border-[#17152B] text-white shadow-[0_24px_48px_-24px_rgba(23,21,43,0.45)] hover:-translate-y-1'
                      : 'bg-white border-[#E8E2FC] text-[#17152B] hover:border-[#7655F7]/50 hover:shadow-[0_20px_44px_-24px_rgba(118,85,247,0.3)] hover:-translate-y-1'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                          isHighlighted
                            ? 'bg-gradient-to-br from-[#7655F7] to-[#9B82FA] text-white'
                            : 'bg-[#F4F1FF] text-[#7655F7] group-hover:bg-[#7655F7] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span
                        className={`text-xs font-mono font-medium tabular-nums ${
                          isHighlighted ? 'text-white/50' : 'text-[#9B97B3]'
                        }`}
                      >
                        {feature.index}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-xl font-bold tracking-tight ${
                        isHighlighted ? 'text-white' : 'text-[#17152B]'
                      }`}
                    >
                      {feature.title}
                    </h3>

                    <p
                      className={`mt-3 text-[15px] leading-relaxed ${
                        isHighlighted ? 'text-white/75' : 'text-[#5B5875]'
                      }`}
                    >
                      {feature.description}
                    </p>
                  </div>

                  <div
                    className={`mt-7 pt-4 border-t flex items-center justify-between text-xs font-medium ${
                      isHighlighted
                        ? 'border-white/15 text-white/80'
                        : 'border-[#F0ECFA] text-[#5B5875]'
                    }`}
                  >
                    <span className="tabular-nums">{feature.metric}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold transition-transform duration-200 group-hover:translate-x-0.5 ${
                        isHighlighted ? 'text-[#B5A3FC]' : 'text-[#7655F7]'
                      }`}
                    >
                      Preview
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
