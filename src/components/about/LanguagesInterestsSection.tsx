import { BookOpen, Compass, Globe2, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { LANGUAGES_AND_INTERESTS } from '../../data/aboutContent';

const INTEREST_ICONS = [BookOpen, Compass, HeartHandshake];

export function LanguagesInterestsSection() {
  return (
    <section
      id="languages-interests"
      aria-labelledby="languages-interests-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              Personal Profile
            </span>
          </div>
          <h2
            id="languages-interests-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
          >
            Languages &amp; Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200/85 bg-[#F5F8FC]/60 p-7 sm:p-8"
          >
            <div className="flex items-center gap-3.5 pb-5 border-b border-slate-200/80">
              <div className="w-11 h-11 rounded-xl bg-[#0869C8]/10 text-[#0869C8] flex items-center justify-center shrink-0">
                <Globe2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#07172F]">Languages</h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-200/75">
              {LANGUAGES_AND_INTERESTS.languages.map((language, idx) => (
                <li
                  key={language}
                  className="py-3.5 flex items-center justify-between text-base font-medium text-[#07172F]"
                >
                  <span>{language}</span>
                  <span className="font-heading text-xs font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Interests Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200/85 bg-[#F5F8FC]/60 p-7 sm:p-8"
          >
            <div className="flex items-center gap-3.5 pb-5 border-b border-slate-200/80">
              <div className="w-11 h-11 rounded-xl bg-[#36A82B]/12 text-[#36A82B] flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#07172F]">Interests</h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-200/75">
              {LANGUAGES_AND_INTERESTS.interests.map((interest, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                return (
                  <li
                    key={interest}
                    className="py-3.5 flex items-center gap-3.5 text-base font-medium text-[#07172F]"
                  >
                    <Icon className="w-4 h-4 text-[#36A82B] shrink-0" aria-hidden="true" />
                    <span>{interest}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
