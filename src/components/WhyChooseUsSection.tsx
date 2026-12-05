import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_CONTENT } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="bg-[#F5F8FC] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Heading & 4 Feature Points */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {WHY_CHOOSE_CONTENT.eyebrow}
              </span>
            </div>

            <h2
              id="why-choose-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight leading-[1.18]"
            >
              {WHY_CHOOSE_CONTENT.heading}
            </h2>

            <p className="mt-4 text-base text-slate-600 leading-[1.7] max-w-[60ch]">
              {WHY_CHOOSE_CONTENT.subheading}
            </p>

            {/* Four Feature Points with Green Check Icons & Blue Headings */}
            <div className="mt-8 space-y-5">
              {WHY_CHOOSE_CONTENT.points.map((point) => (
                <div
                  key={point.id}
                  className="flex items-start gap-4 bg-white rounded-xl border border-slate-200/80 p-5 shadow-[0_4px_18px_rgba(7,23,47,0.03)]"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#36A82B]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-[#36A82B]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#0869C8]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Large Architectural Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full min-h-[340px] sm:min-h-[420px] lg:min-h-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(7,23,47,0.08)]">
              <SafeImage
                src={WHY_CHOOSE_CONTENT.image}
                alt={WHY_CHOOSE_CONTENT.imageAlt}
                fallbackTitle="Why Choose GLOBETECH CONSULTANTS LLP"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
