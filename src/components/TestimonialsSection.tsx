import { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/englifyData';
import type { TestimonialItem } from '../data/englifyData';
import { Reveal } from './Reveal';

function StudentAvatar({ student }: { student: TestimonialItem }) {
  const [failed, setFailed] = useState(false);
  const initials = student.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  if (failed) {
    return (
      <div
        aria-label={student.name}
        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7655F7] to-[#9B82FA] text-white font-display font-bold text-sm flex items-center justify-center shrink-0"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={student.avatar}
      alt={`Portrait of ${student.name}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-12 h-12 rounded-full object-cover ring-2 ring-[#EFEBF9] shrink-0"
    />
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F6FF] border-b border-[#ECE7FA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#7655F7] mb-3">
            Learner Stories
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#17152B] leading-[1.15]">
            What Our Students Say
          </h2>
          <p className="text-base sm:text-lg text-[#5B5875] mt-4">
            Real outcomes from professionals and students building confident
            English habits every day.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="h-full rounded-[24px] bg-white border border-[#E8E2FC] p-7 flex flex-col justify-between hover:border-[#7655F7]/40 hover:shadow-[0_20px_44px_-24px_rgba(118,85,247,0.28)] transition-all duration-200">
                <div>
                  <div
                    className="flex items-center gap-1 mb-5"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-4 h-4 fill-[#7655F7] text-[#7655F7]"
                      />
                    ))}
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#17152B]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#F0ECFA] flex items-center gap-3.5">
                  <StudentAvatar student={item} />
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[#17152B] truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#5B5875] mt-0.5 truncate">
                      {item.role}
                      <span aria-hidden="true" className="mx-1.5 text-[#C7BFEF]">
                        ·
                      </span>
                      <span className="font-semibold text-[#7655F7]">
                        {item.level}
                      </span>
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
