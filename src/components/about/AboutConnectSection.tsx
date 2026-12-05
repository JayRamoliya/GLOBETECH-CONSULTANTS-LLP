import { ArrowRight, Linkedin, Mail, Phone } from 'lucide-react';
import { ABOUT_CONNECT_DATA, PROFILE_DATA } from '../../data/aboutContent';

interface AboutConnectSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

export function AboutConnectSection({ onOpenInquiry }: AboutConnectSectionProps) {
  return (
    <section
      id="about-connect"
      aria-labelledby="about-connect-heading"
      className="relative overflow-hidden bg-gradient-to-r from-[#0869C8] via-[#0F7CA0] to-[#36A82B] py-20 lg:py-24 text-white"
    >
      {/* Subtle Architectural Grid Overlay */}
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
        <div className="max-w-3xl">
          <h2
            id="about-connect-heading"
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.18]"
          >
            {ABOUT_CONNECT_DATA.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/92 leading-relaxed">
            {ABOUT_CONNECT_DATA.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('Direct Consultation — Tejas Soni')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-[#07172F] text-[#07172F] hover:text-white text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 shadow-lg shadow-[#07172F]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0869C8]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Contact Tejas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={PROFILE_DATA.contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/40 bg-white/12 hover:bg-white hover:text-[#07172F] backdrop-blur-sm text-white text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0869C8]"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>Connect on LinkedIn</span>
            </a>

            <a
              href={PROFILE_DATA.contact.emailHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/40 bg-white/12 hover:bg-white hover:text-[#07172F] backdrop-blur-sm text-white text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0869C8]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
