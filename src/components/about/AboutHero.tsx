import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_HERO_DATA } from '../../data/aboutContent';
import { ROUTES } from '../../routes/routesConfig';
import { SafeImage } from '../SafeImage';

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-[#07172F] text-white"
    >
      {/* Watershed & Sustainable Infrastructure Photography */}
      <div className="absolute inset-0">
        <SafeImage
          src={ABOUT_HERO_DATA.backgroundImage}
          alt={ABOUT_HERO_DATA.backgroundAlt}
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07172F]/94 via-[#07172F]/80 to-[#07172F]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07172F]/90 via-transparent to-[#07172F]/45"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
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
              About Us
            </li>
          </ol>
        </motion.nav>

        <div className="max-w-3xl">
          <motion.h1
            id="about-hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-white"
          >
            {ABOUT_HERO_DATA.heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-lg lg:text-xl text-slate-200/95 leading-relaxed max-w-2xl"
          >
            {ABOUT_HERO_DATA.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
          />
        </div>
      </div>
    </section>
  );
}
