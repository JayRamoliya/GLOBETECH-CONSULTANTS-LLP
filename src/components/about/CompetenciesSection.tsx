import { Briefcase, Check, Droplets, Map, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPETENCIES_DATA, type CompetencyIconKey } from '../../data/aboutContent';

const ICON_MAP: Record<CompetencyIconKey, typeof Briefcase> = {
  briefcase: Briefcase,
  map: Map,
  droplets: Droplets,
  users: Users,
};

export function CompetenciesSection() {
  return (
    <section
      id="core-competencies"
      aria-labelledby="competencies-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              Areas of Strength
            </span>
          </div>
          <h2
            id="competencies-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
          >
            Core Competencies
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-[1.7]">
            Integrated technical, managerial, hydrological, and community engagement capabilities
            applied across rural and coastal water development programs.
          </p>
        </div>

        <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {COMPETENCIES_DATA.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            const isGreen = category.accent === 'green';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl bg-[#F5F8FC]/65 hover:bg-white border border-slate-200/85 hover:border-[#0869C8]/35 p-7 shadow-[0_6px_22px_rgba(7,23,47,0.03)] hover:shadow-[0_14px_34px_rgba(7,23,47,0.08)] transition-all duration-200 flex flex-col"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-200 ${
                    isGreen
                      ? 'bg-[#36A82B]/12 text-[#36A82B] group-hover:bg-[#36A82B] group-hover:text-white'
                      : 'bg-[#0869C8]/12 text-[#0869C8] group-hover:bg-[#0869C8] group-hover:text-white'
                  }`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>

                <h3 className="font-heading text-lg font-bold text-[#07172F] leading-snug">
                  {category.title}
                </h3>

                <ul className="mt-5 pt-5 border-t border-slate-200/80 space-y-3 flex-1">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isGreen ? 'text-[#36A82B]' : 'text-[#0869C8]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
