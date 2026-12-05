import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_CONTENT } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#07172F] text-white"
    >
      {/* Architectural Background Photography */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_CONTENT.backgroundImage}
          alt={HERO_CONTENT.backgroundAlt}
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        {/* Layered Dark Navy Readability Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07172F]/95 via-[#07172F]/82 to-[#07172F]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07172F] via-transparent to-[#07172F]/40"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span aria-hidden="true" className="h-[2px] w-10 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-medium tracking-[0.16em] text-slate-200 uppercase">
              {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-white"
          >
            {HERO_CONTENT.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200/95 leading-relaxed max-w-2xl font-normal"
          >
            {HERO_CONTENT.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#0869C8] hover:bg-[#0654A3] text-white text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 shadow-lg shadow-[#0869C8]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07172F]"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onOpenInquiry('Consultation Request')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg border border-white/35 bg-white/10 hover:bg-[#36A82B] hover:border-[#36A82B] backdrop-blur-sm text-white text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A82B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07172F]"
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </motion.div>
        </div>

        {/* Three Compact Company Achievement Highlight Cards (Editable Placeholders) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6"
        >
          {HERO_CONTENT.metrics.map((metric, index) => (
            <div
              key={metric.id}
              className="rounded-xl bg-[#07172F]/78 backdrop-blur-md border border-white/15 px-6 py-5 transition-colors duration-200 hover:border-[#36A82B]/60"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                  {metric.value}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1 w-8 rounded-full ${
                    index === 1 ? 'bg-[#36A82B]' : 'bg-[#0869C8]'
                  }`}
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-white/95">{metric.label}</p>
              <p className="mt-1 text-xs text-slate-300/80">{metric.note}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
