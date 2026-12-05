import { ArrowRight } from 'lucide-react';
import { CONTACT_CTA_CONTENT } from '../data/siteContent';

interface ContactCtaSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

export function ContactCtaSection({ onOpenInquiry }: ContactCtaSectionProps) {
  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-cta-heading"
      className="relative overflow-hidden bg-gradient-to-r from-[#0869C8] via-[#0F7CA0] to-[#36A82B] py-20 lg:py-24 text-white"
    >
      {/* Subtle Architectural Line Texture */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-12 pointer-events-none"
      >
        <g stroke="#FFFFFF" strokeWidth="1" fill="none">
          <line x1="0" y1="100" x2="1200" y2="100" />
          <line x1="0" y1="200" x2="1200" y2="200" />
          <line x1="0" y1="300" x2="1200" y2="300" />
          <line x1="240" y1="0" x2="240" y2="400" />
          <line x1="600" y1="0" x2="600" y2="400" />
          <line x1="960" y1="0" x2="960" y2="400" />
          <circle cx="960" cy="200" r="180" />
        </g>
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              id="contact-cta-heading"
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.18]"
            >
              {CONTACT_CTA_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
              {CONTACT_CTA_CONTENT.subheading}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('Project Consultation Inquiry')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white hover:bg-[#07172F] text-[#07172F] hover:text-white text-sm font-semibold tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 shadow-xl shadow-[#07172F]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0869C8]"
            >
              <span>{CONTACT_CTA_CONTENT.buttonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
