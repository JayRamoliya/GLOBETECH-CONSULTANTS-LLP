import { motion } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../../data/aboutContent';

export function AchievementsSection() {
  return (
    <section
      id="key-achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden bg-[#07172F] text-white py-20 lg:py-28"
    >
      {/* Subtle Topographic / Watershed Contour Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
      >
        <g fill="none" stroke="#FFFFFF" strokeWidth="1">
          <path d="M0 390 Q360 310 720 370 T1440 340" />
          <path d="M0 430 Q360 350 720 410 T1440 380" stroke="#36A82B" strokeWidth="1.5" />
          <path d="M0 110 Q420 50 840 120 T1440 90" stroke="#0869C8" strokeWidth="1.5" />
        </g>
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              {ACHIEVEMENTS_DATA.eyebrow}
            </span>
          </div>
          <h2
            id="achievements-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            {ACHIEVEMENTS_DATA.heading}
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            {ACHIEVEMENTS_DATA.impactSummary}
          </p>
        </div>

        {/* Four Large Numerical Achievement Cards */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-white/[0.06] border border-white/12 hover:border-[#36A82B]/50 p-7 sm:p-8 backdrop-blur-sm transition-colors duration-200 flex flex-col justify-between"
            >
              <div
                aria-hidden="true"
                className={`h-1 w-12 rounded-full mb-6 ${
                  stat.accent === 'green' ? 'bg-[#36A82B]' : 'bg-[#0869C8]'
                }`}
              />
              <div>
                <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm sm:text-[15px] font-medium text-slate-200 leading-snug">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
