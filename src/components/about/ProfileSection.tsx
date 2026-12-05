import { ExternalLink, Linkedin, Mail, MapPin, Phone, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DATA } from '../../data/aboutContent';

export function ProfileSection() {
  return (
    <section
      id="professional-profile"
      aria-labelledby="profile-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Portrait Placeholder & Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-2xl border border-slate-200/85 bg-[#F5F8FC] overflow-hidden shadow-[0_14px_40px_rgba(7,23,47,0.06)] flex flex-col">
              {/* Top Corporate Brand Accent Bar */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
              />

              {/* Dignified Executive Portrait Placeholder */}
              <div className="relative aspect-[4/4.2] sm:aspect-[4/3.6] bg-gradient-to-br from-[#07172F] via-[#0A2548] to-[#083B68] flex flex-col items-center justify-center p-8 overflow-hidden">
                {/* Subtle Architectural Contour Lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 320"
                  className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                >
                  <g fill="none" stroke="#FFFFFF" strokeWidth="1">
                    <circle cx="180" cy="145" r="92" />
                    <circle cx="180" cy="145" r="134" />
                    <line x1="0" y1="265" x2="360" y2="265" />
                    <path d="M20 295 Q180 245 340 288" stroke="#36A82B" strokeWidth="2" />
                  </g>
                </svg>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm flex items-center justify-center shadow-lg">
                    <User className="w-12 h-12 sm:w-14 sm:h-14 text-white/85" aria-hidden="true" />
                  </div>
                  <span className="mt-5 font-heading text-xs font-semibold tracking-[0.2em] text-slate-300 uppercase">
                    Portrait Placeholder
                  </span>
                  <span className="mt-1 text-xs text-slate-400">
                    Official photograph of {PROFILE_DATA.name}
                  </span>
                </div>
              </div>

              {/* Identity Metadata Block */}
              <div className="p-6 sm:p-8 bg-white flex-1 flex flex-col justify-between">
                <div>
                  <h2
                    id="profile-heading"
                    className="font-heading text-2xl sm:text-[1.7rem] font-bold tracking-tight text-[#07172F]"
                  >
                    {PROFILE_DATA.name}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm font-semibold tracking-wider text-[#0869C8]">
                    {PROFILE_DATA.designation}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium tracking-wide text-[#36A82B]">
                    {PROFILE_DATA.specialization}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center gap-2.5 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-[#0869C8] shrink-0" aria-hidden="true" />
                  <span>{PROFILE_DATA.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Professional Overview & Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                Key Leadership Profile
              </span>
            </div>

            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight leading-[1.18]">
              {PROFILE_DATA.overviewHeading}
            </h3>

            <p className="mt-6 text-base sm:text-[17px] text-slate-600 leading-[1.82] max-w-[65ch]">
              {PROFILE_DATA.summary}
            </p>

            {/* Structured Contact Information */}
            <div className="mt-9 pt-8 border-t border-slate-200/85">
              <h4 className="font-heading text-sm font-semibold tracking-wider text-[#07172F] uppercase mb-5">
                Direct Contact Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={PROFILE_DATA.contact.phoneHref}
                  className="group flex items-start gap-3.5 rounded-xl border border-slate-200/85 bg-[#F5F8FC]/70 hover:bg-white hover:border-[#0869C8]/40 p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0869C8]/10 text-[#0869C8] group-hover:bg-[#0869C8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Phone</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#07172F] tabular-nums truncate">
                      {PROFILE_DATA.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_DATA.contact.emailHref}
                  className="group flex items-start gap-3.5 rounded-xl border border-slate-200/85 bg-[#F5F8FC]/70 hover:bg-white hover:border-[#36A82B]/45 p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#36A82B]/10 text-[#36A82B] group-hover:bg-[#36A82B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#07172F] truncate">
                      {PROFILE_DATA.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_DATA.contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 group flex items-center justify-between gap-4 rounded-xl border border-slate-200/85 bg-[#F5F8FC]/70 hover:bg-white hover:border-[#0869C8]/40 p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#0869C8]/10 text-[#0869C8] group-hover:bg-[#0869C8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">LinkedIn Profile</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0869C8] group-hover:underline truncate">
                        {PROFILE_DATA.contact.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0869C8] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
