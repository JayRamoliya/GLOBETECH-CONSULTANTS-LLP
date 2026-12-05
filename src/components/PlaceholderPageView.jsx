import { Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { ROUTES } from '../routes/routesConfig';

export function PlaceholderPageView({ title, subtitle, eyebrow, note }) {
  const { openInquiry } = useOutletContext();

  return (
    <>
      {/* Corporate Banner */}
      <section className="bg-[#07172F] text-white py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        >
          <g fill="none" stroke="#FFFFFF" strokeWidth="1">
            <line x1="0" y1="80" x2="1200" y2="80" />
            <line x1="0" y1="160" x2="1200" y2="160" />
            <line x1="0" y1="240" x2="1200" y2="240" />
            <path d="M0 270 Q400 200 800 250 T1200 210" stroke="#36A82B" strokeWidth="1.5" />
          </g>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
              <li>
                <Link
                  to={ROUTES.HOME}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[#36A82B] font-semibold">
                {title}
              </li>
            </ol>
          </nav>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <div
            aria-hidden="true"
            className="mt-7 h-1 w-16 rounded-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
          />
        </div>
      </section>

      {/* Clean Placeholder Content Card */}
      <section className="bg-[#F5F8FC] py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-slate-200/85 p-8 sm:p-10 lg:p-12 shadow-[0_12px_36px_rgba(7,23,47,0.05)]">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {eyebrow}
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#07172F] tracking-tight">
              Content Coming Soon
            </h2>

            <p className="mt-4 text-base text-slate-600 leading-[1.75] max-w-[60ch]">
              {note}
            </p>

            <div className="mt-8 pt-7 border-t border-slate-100 flex flex-wrap items-center gap-4">
              <Link
                to={ROUTES.HOME}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0869C8] hover:bg-[#0654A3] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <Link
                to={ROUTES.ABOUT}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-200 bg-white hover:border-[#0869C8] text-[#07172F] hover:text-[#0869C8] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <span>View About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => openInquiry(`${title} Page Inquiry`)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#36A82B] hover:bg-[#2B8A22] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>GET IN TOUCH</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
