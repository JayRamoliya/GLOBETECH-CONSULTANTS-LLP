import { ArrowRight, Compass, Layers, Leaf, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES_CONTENT, type ServiceIconKey, type ServiceItem } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const ICON_MAP: Record<ServiceIconKey, typeof Compass> = {
  compass: Compass,
  layers: Layers,
  shield: ShieldCheck,
  leaf: Leaf,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-[#F5F8FC] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              {SERVICES_CONTENT.eyebrow}
            </span>
          </div>
          <h2
            id="services-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
          >
            {SERVICES_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-[1.7]">
            {SERVICES_CONTENT.subheading}
          </p>
        </div>

        {/* 4-Column Service Cards */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {SERVICES_CONTENT.items.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const isGreenAccent = index % 2 === 1;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between bg-white rounded-2xl border border-slate-200/80 p-7 shadow-[0_8px_28px_rgba(7,23,47,0.04)] hover:shadow-[0_16px_38px_rgba(7,23,47,0.09)] hover:border-[#0869C8]/35 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        isGreenAccent
                          ? 'bg-[#36A82B]/10 text-[#36A82B] group-hover:bg-[#36A82B] group-hover:text-white'
                          : 'bg-[#0869C8]/10 text-[#0869C8] group-hover:bg-[#0869C8] group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-sm font-semibold text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-semibold text-[#07172F] group-hover:text-[#0869C8] transition-colors duration-200 leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-[1.68]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0869C8] hover:text-[#36A82B] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-4 rounded-sm"
                  >
                    <span>Explore More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
