import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';
import { NAV_ROUTES, ROUTES } from '../routes/routesConfig';

export function Header({ onOpenInquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-md shadow-[0_4px_24px_rgba(7,23,47,0.06)] border-b border-slate-200/80'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-[72px] lg:h-[80px]">
          {/* Zone 1: Official Brand Logo */}
          <Link
            to={ROUTES.HOME}
            aria-label={`${SITE_BRAND.companyName} — Home`}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-2 rounded-md"
          >
            <img
              src={SITE_BRAND.logoSrc}
              alt={SITE_BRAND.logoAlt}
              className="h-10 sm:h-11 lg:h-12 w-auto max-w-[220px] sm:max-w-[260px] object-contain mix-blend-multiply"
            />
          </Link>

          {/* Zone 2: Desktop Navigation using NavLink */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ROUTES.map((route) => (
              <NavLink
                key={route.id}
                to={route.path}
                end={route.end}
                className={({ isActive }) =>
                  `relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-4 rounded-sm ${
                    isActive
                      ? 'text-[#0869C8] font-semibold'
                      : 'text-[#07172F]/80 font-medium hover:text-[#0869C8]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{route.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('General Consulting Inquiry')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#36A82B] hover:bg-[#2B8A22] active:scale-[0.99] text-white text-xs sm:text-[13px] font-semibold tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A82B] focus-visible:ring-offset-2"
            >
              GET IN TOUCH
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#07172F] hover:bg-[#F5F8FC] border border-slate-200/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="lg:hidden bg-white border-t border-slate-200/80 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
            {NAV_ROUTES.map((route) => (
              <NavLink
                key={route.id}
                to={route.path}
                end={route.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[#F5F8FC] text-[#0869C8] font-semibold'
                      : 'text-[#07172F]/85 font-medium hover:bg-[#F5F8FC] hover:text-[#0869C8]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{route.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-6 h-0.5 rounded-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry('General Consulting Inquiry');
                }}
                className="w-full py-3 px-4 rounded-lg bg-[#36A82B] hover:bg-[#2B8A22] text-white text-sm font-semibold tracking-wider transition-colors cursor-pointer"
              >
                GET IN TOUCH
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
