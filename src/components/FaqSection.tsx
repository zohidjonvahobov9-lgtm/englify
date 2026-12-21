import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/englifyData';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-[#F8F6FF] border-t border-[#ECE7FA]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-sm font-semibold text-[#7655F7] mb-3">
            Common Questions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#17152B]">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-[#5B5875] mt-4 max-w-xl mx-auto">
            Quick answers on how Englify helps you build lasting fluency with
            focused daily sessions.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[24px] bg-white border border-[#E6E0F8] divide-y divide-[#EFEBF9] overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 sm:px-8 py-6 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9FE] transition-colors"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#17152B]">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#7655F7] text-white rotate-45'
                          : 'bg-[#F4F1FF] text-[#7655F7]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 sm:px-8 pb-6 text-[15px] leading-relaxed text-[#5B5875] max-w-3xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
