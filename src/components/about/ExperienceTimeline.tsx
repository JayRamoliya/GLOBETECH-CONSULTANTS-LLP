import { Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE_TIMELINE } from '../../data/aboutContent';

export function ExperienceTimeline() {
  return (
    <section
      id="professional-experience"
      aria-labelledby="experience-heading"
      className="bg-[#F5F8FC] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              Career Progression
            </span>
          </div>
          <h2
            id="experience-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
          >
            Professional Experience
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-[1.7]">
            Over 6 years of progressive leadership across corporate CSR water resource initiatives,
            watershed engineering, natural resource management, and civil infrastructure delivery.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="mt-12 lg:mt-16 relative">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#0869C8] via-[#0869C8]/40 to-[#36A82B]/40"
          />

          <ol className="space-y-7 lg:space-y-8">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-11 sm:pl-14"
              >
                {/* Timeline Milestone Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[7px] sm:left-[11px] top-7 w-[18px] h-[18px] rounded-full border-[3px] border-[#F5F8FC] shadow-sm ${
                    item.isCurrent ? 'bg-[#36A82B]' : 'bg-[#0869C8]'
                  }`}
                />

                <article className="bg-white rounded-2xl border border-slate-200/85 p-6 sm:p-8 shadow-[0_8px_28px_rgba(7,23,47,0.04)] hover:border-[#0869C8]/35 hover:shadow-[0_14px_36px_rgba(7,23,47,0.08)] transition-all duration-200">
                  {/* Top Row: Role & Organization + Period/Location */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 pb-5 border-b border-slate-100">
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#07172F] leading-snug">
                        {item.role}{' '}
                        <span className="font-medium text-slate-400" aria-hidden="true">
                          –
                        </span>{' '}
                        <span className="text-[#0869C8]">{item.organization}</span>
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1.5 text-slate-700">
                          <Calendar className="w-3.5 h-3.5 text-[#0869C8]" aria-hidden="true" />
                          <span className="tabular-nums">{item.period}</span>
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#36A82B]" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>

                    {item.budgetHighlight && (
                      <div className="shrink-0 lg:text-right">
                        <span className="font-heading text-sm font-semibold text-[#36A82B] tabular-nums">
                          {item.budgetHighlight}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Responsibilities List */}
                  <ul className="mt-5 grid grid-cols-1 gap-2.5">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li
                        key={`${item.id}-resp-${rIdx}`}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-600 leading-[1.68]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#36A82B] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
