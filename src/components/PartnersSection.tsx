import { PARTNERS_CONTENT, type PartnerItem } from '../data/siteContent';

function PartnerMark({ type }: { type: PartnerItem['markType'] }) {
  switch (type) {
    case 'hex':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
          <polygon
            points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
            fill="none"
            stroke="#0869C8"
            strokeWidth="2.4"
          />
          <polygon points="18,10 25,14 25,22 18,26 11,22 11,14" fill="#36A82B" fillOpacity="0.85" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
          <path d="M6 29V17a12 12 0 0 1 24 0v12" fill="none" stroke="#0869C8" strokeWidth="2.5" />
          <path d="M12 29V18a6 6 0 0 1 12 0v11" fill="none" stroke="#36A82B" strokeWidth="2.5" />
          <line x1="4" y1="29" x2="32" y2="29" stroke="#07172F" strokeWidth="2.2" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
          <rect x="5" y="5" width="11" height="11" rx="2" fill="#0869C8" />
          <rect x="20" y="5" width="11" height="11" rx="2" fill="#36A82B" />
          <rect x="5" y="20" width="11" height="11" rx="2" fill="#07172F" fillOpacity="0.8" />
          <rect x="20" y="20" width="11" height="11" rx="2" fill="none" stroke="#0869C8" strokeWidth="2.2" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="none" stroke="#0869C8" strokeWidth="2.3" />
          <ellipse
            cx="18"
            cy="18"
            rx="15"
            ry="6"
            transform="rotate(-24 18 18)"
            fill="none"
            stroke="#36A82B"
            strokeWidth="2.2"
          />
        </svg>
      );
    case 'pillar':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
          <rect x="6" y="14" width="5.5" height="16" rx="1" fill="#0869C8" />
          <rect x="15.2" y="8" width="5.5" height="22" rx="1" fill="#36A82B" />
          <rect x="24.5" y="18" width="5.5" height="12" rx="1" fill="#07172F" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
          <polygon points="18,5 32,29 4,29" fill="none" stroke="#0869C8" strokeWidth="2.4" />
          <polygon points="18,14 25,29 11,29" fill="#36A82B" fillOpacity="0.85" />
        </svg>
      );
  }
}

export function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="bg-white border-y border-slate-200/80 py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#36A82B]" />
            <span className="text-xs font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              {PARTNERS_CONTENT.eyebrow}
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#36A82B]" />
          </div>
          <h2
            id="partners-heading"
            className="font-heading text-2xl sm:text-3xl font-bold text-[#07172F] tracking-tight"
          >
            {PARTNERS_CONTENT.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-500">{PARTNERS_CONTENT.subheading}</p>
        </div>

        {/* Horizontal Grayscale-to-Color Partner Logo Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {PARTNERS_CONTENT.items.map((partner) => (
            <div
              key={partner.id}
              className="group flex items-center justify-center gap-3 rounded-xl border border-slate-200/75 bg-white px-4 py-5 grayscale opacity-65 hover:grayscale-0 hover:opacity-100 hover:border-[#0869C8]/35 hover:shadow-[0_8px_24px_rgba(7,23,47,0.06)] transition-all duration-200"
            >
              <PartnerMark type={partner.markType} />
              <div className="min-w-0">
                <p className="font-heading text-xs sm:text-[13px] font-semibold text-[#07172F] truncate">
                  {partner.name}
                </p>
                <p className="text-[11px] text-slate-500 truncate">{partner.sectorPlaceholder}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
