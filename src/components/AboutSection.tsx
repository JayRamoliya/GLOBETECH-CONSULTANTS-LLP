import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Lightbulb, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/siteContent';
import { ROUTES } from '../routes/routesConfig';
import { SafeImage } from './SafeImage';

const HIGHLIGHT_ICONS = [Compass, Lightbulb, Sprout];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Corporate Image & Floating Achievement Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex flex-col"
          >
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(7,23,47,0.08)]">
              <SafeImage
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                fallbackTitle="GLOBETECH Consulting Environment"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Small Floating Experience / Achievement Card (Editable Placeholder) */}
            <div className="sm:absolute sm:bottom-6 sm:right-6 mt-4 sm:mt-0 bg-white rounded-xl shadow-[0_14px_34px_rgba(7,23,47,0.12)] border border-slate-200/80 px-6 py-5 sm:max-w-[240px]">
              <div
                aria-hidden="true"
                className="h-1 w-10 rounded-full bg-gradient-to-r from-[#0869C8] to-[#36A82B] mb-3"
              />
              <p className="font-heading text-3xl font-bold text-[#0869C8] tracking-tight tabular-nums">
                {ABOUT_CONTENT.floatingCard.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#07172F]">
                {ABOUT_CONTENT.floatingCard.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {ABOUT_CONTENT.floatingCard.caption}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Company Introduction & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight leading-[1.18]"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="mt-5 text-base text-slate-600 leading-[1.7] max-w-[62ch]">
              {ABOUT_CONTENT.description}
            </p>

            {/* Three Key Highlights */}
            <div className="mt-8 divide-y divide-slate-200/75 border-y border-slate-200/75">
              {ABOUT_CONTENT.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div key={item.id} className="py-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F5F8FC] border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon
                        className={`w-5 h-5 ${idx === 2 ? 'text-[#36A82B]' : 'text-[#0869C8]'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading text-[15px] font-semibold text-[#07172F]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                to={ROUTES.ABOUT}
                className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[#0869C8] hover:text-[#36A82B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-4 rounded-sm"
              >
                <span>{ABOUT_CONTENT.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
