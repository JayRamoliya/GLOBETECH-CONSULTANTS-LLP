import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { INSIGHTS_CONTENT, type InsightItem } from '../data/siteContent';

interface InsightsSectionProps {
  onSelectInsight: (insight: InsightItem) => void;
  onViewAllArticles: () => void;
}

function EditorialCoverArtwork({ variant }: { variant: InsightItem['visualVariant'] }) {
  if (variant === 'elevation') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="elevBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#07172F" />
            <stop offset="100%" stopColor="#0B2E59" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#elevBg)" />
        {/* Architectural Grid */}
        <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
          <line x1="0" y1="60" x2="400" y2="60" />
          <line x1="0" y1="120" x2="400" y2="120" />
          <line x1="0" y1="180" x2="400" y2="180" />
          <line x1="80" y1="0" x2="80" y2="240" />
          <line x1="160" y1="0" x2="160" y2="240" />
          <line x1="240" y1="0" x2="240" y2="240" />
          <line x1="320" y1="0" x2="320" y2="240" />
        </g>
        {/* Architectural Tower Elevation Lines */}
        <rect x="70" y="75" width="70" height="165" fill="#0869C8" fillOpacity="0.28" stroke="#0869C8" strokeWidth="1.5" />
        <rect x="155" y="42" width="90" height="198" fill="#0869C8" fillOpacity="0.42" stroke="#60A5FA" strokeWidth="1.5" />
        <rect x="260" y="96" width="70" height="144" fill="#36A82B" fillOpacity="0.22" stroke="#36A82B" strokeWidth="1.5" />
        <path d="M40 205 Q200 165 360 198" fill="none" stroke="#36A82B" strokeWidth="2.5" />
        <line x1="155" y1="88" x2="245" y2="88" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="155" y1="126" x2="245" y2="126" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="155" y1="164" x2="245" y2="164" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'infrastructure') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="infraBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#082447" />
            <stop offset="100%" stopColor="#0869C8" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#infraBg)" />
        <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
          <circle cx="200" cy="180" r="95" fill="none" />
          <circle cx="200" cy="180" r="145" fill="none" />
        </g>
        {/* Cable-stayed Span Geometry */}
        <line x1="30" y1="175" x2="370" y2="175" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M135 175 L155 58 L175 175" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M245 175 L265 78 L285 175" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="2" />
        <g stroke="#36A82B" strokeWidth="1.4" strokeOpacity="0.9">
          <line x1="155" y1="68" x2="65" y2="175" />
          <line x1="155" y1="84" x2="95" y2="175" />
          <line x1="155" y1="68" x2="225" y2="175" />
          <line x1="265" y1="88" x2="345" y2="175" />
        </g>
        <path d="M30 202 Q200 185 370 206" fill="none" stroke="#36A82B" strokeWidth="2.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sustainBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#07172F" />
          <stop offset="55%" stopColor="#0B3B49" />
          <stop offset="100%" stopColor="#1D6B2A" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#sustainBg)" />
      {/* Global Latitude / Sustainability Geometry */}
      <circle cx="200" cy="120" r="76" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
      <ellipse cx="200" cy="120" rx="40" ry="76" fill="none" stroke="#0869C8" strokeWidth="1.5" />
      <ellipse cx="200" cy="120" rx="76" ry="28" fill="none" stroke="#36A82B" strokeWidth="1.8" />
      <path
        d="M150 155 C150 95, 215 70, 258 78 C248 130, 212 162, 150 155 Z"
        fill="#36A82B"
        fillOpacity="0.35"
        stroke="#7AE571"
        strokeWidth="1.6"
      />
      <path d="M152 153 C182 132, 216 105, 250 84" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.5" />
    </svg>
  );
}

export function InsightsSection({ onSelectInsight, onViewAllArticles }: InsightsSectionProps) {
  return (
    <section id="insights" aria-labelledby="insights-heading" className="bg-[#F5F8FC] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {INSIGHTS_CONTENT.eyebrow}
              </span>
            </div>
            <h2
              id="insights-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
            >
              {INSIGHTS_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-[1.7]">
              {INSIGHTS_CONTENT.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllArticles}
            className="self-start lg:self-end inline-flex items-center gap-2.5 px-6 py-3 rounded-lg border border-[#0869C8] text-[#0869C8] hover:bg-[#0869C8] hover:text-white text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-2"
          >
            <span>{INSIGHTS_CONTENT.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3 Blog Cards */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {INSIGHTS_CONTENT.items.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-[0_8px_28px_rgba(7,23,47,0.04)] hover:shadow-[0_18px_40px_rgba(7,23,47,0.09)] transition-all duration-200"
            >
              {/* Architectural Editorial Featured Graphic */}
              <div className="aspect-[16/10] overflow-hidden bg-[#07172F]">
                <EditorialCoverArtwork variant={article.visualVariant} />
              </div>

              <div className="flex-1 flex flex-col p-6 sm:p-7">
                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="text-[#0869C8] font-semibold">{article.category}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>{article.datePlaceholder}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>{article.readTimePlaceholder}</span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-semibold text-[#07172F] group-hover:text-[#0869C8] transition-colors duration-200 leading-snug">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-[1.68] flex-1">
                  {article.excerpt}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectInsight(article)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0869C8] hover:text-[#36A82B] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-4 rounded-sm"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
