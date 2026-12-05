import { Link, NavLink } from 'react-router-dom';
import { Clock, Globe, Linkedin, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { FOOTER_CONTENT, SERVICES_CONTENT, SITE_BRAND } from '../data/siteContent';
import { NAV_ROUTES, ROUTES } from '../routes/routesConfig';

export function Footer({ onSelectService, onOpenFuturePage, onOpenInquiry }) {
  const socialChannels = [
    { label: 'LinkedIn (Placeholder)', icon: Linkedin },
    { label: 'Corporate Website (Placeholder)', icon: Globe },
    { label: 'Share Profile (Placeholder)', icon: Share2 },
  ];

  return (
    <footer className="bg-[#07172F] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* Column 1: Brand Logo & Introduction */}
          <div className="lg:col-span-4">
            <Link
              to={ROUTES.HOME}
              aria-label={`${SITE_BRAND.companyName} — Home`}
              className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A82B]"
            >
              <img
                src={SITE_BRAND.logoSrc}
                alt={SITE_BRAND.logoAlt}
                className="h-10 sm:h-11 w-auto max-w-[230px] object-contain"
              />
            </Link>

            <p className="mt-5 text-sm text-slate-300/90 leading-[1.75] max-w-[38ch]">
              {FOOTER_CONTENT.intro}
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialChannels.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onOpenFuturePage(label)}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-white/8 hover:bg-[#0869C8] border border-white/10 text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36A82B]"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links using React Router NavLink */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ROUTES.map((route) => (
                <li key={route.id}>
                  <NavLink
                    to={route.path}
                    end={route.end}
                    className={({ isActive }) =>
                      `transition-colors hover:text-white hover:underline underline-offset-4 ${
                        isActive ? 'text-[#36A82B] font-semibold' : 'text-slate-300'
                      }`
                    }
                  >
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES_CONTENT.items.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Contact Information
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#36A82B] shrink-0 mt-1" aria-hidden="true" />
                <span className="text-slate-300 leading-relaxed">
                  {FOOTER_CONTENT.contactPlaceholders.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#36A82B] shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Callback Request')}
                  className="text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                >
                  {FOOTER_CONTENT.contactPlaceholders.phone}
                </button>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#36A82B] shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Email Inquiry')}
                  className="text-slate-300 hover:text-white transition-colors text-left break-all cursor-pointer"
                >
                  {FOOTER_CONTENT.contactPlaceholders.email}
                </button>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#36A82B] shrink-0" aria-hidden="true" />
                <span className="text-slate-300">
                  {FOOTER_CONTENT.contactPlaceholders.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{SITE_BRAND.copyright}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenFuturePage('Privacy Policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenFuturePage('Terms of Service')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
