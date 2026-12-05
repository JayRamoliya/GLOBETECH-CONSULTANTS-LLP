import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../../data/aboutContent';
import { SafeImage } from '../SafeImage';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-[#F5F8FC] py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Education Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {EDUCATION_DATA.eyebrow}
              </span>
            </div>

            <h2
              id="education-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
            >
              {EDUCATION_DATA.heading}
            </h2>

            <div className="mt-8 rounded-2xl bg-white border border-slate-200/85 p-7 sm:p-9 shadow-[0_10px_32px_rgba(7,23,47,0.05)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0869C8]/10 text-[#0869C8] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#07172F] leading-snug">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="mt-2 inline-flex items-start gap-2 text-sm sm:text-base font-medium text-[#0869C8]">
                    <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#36A82B]" aria-hidden="true" />
                    <span>{EDUCATION_DATA.institution}</span>
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F8FC] border border-slate-200/80 text-[#0869C8] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Graduation Year</p>
                    <p className="font-heading text-lg font-bold text-[#07172F] tabular-nums">
                      {EDUCATION_DATA.graduationYear}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F8FC] border border-slate-200/80 text-[#36A82B] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Percentage</p>
                    <p className="font-heading text-lg font-bold text-[#07172F] tabular-nums">
                      {EDUCATION_DATA.percentage}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Water Conservation Engineering Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full min-h-[280px] sm:min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden shadow-[0_16px_42px_rgba(7,23,47,0.08)]">
              <SafeImage
                src={EDUCATION_DATA.image}
                alt={EDUCATION_DATA.imageAlt}
                fallbackTitle="Civil Engineering & Water Conservation"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
