import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_CONTENT } from '../data/siteContent';

interface FaqSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

export function FaqSection({ onOpenInquiry }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {FAQ_CONTENT.eyebrow}
              </span>
            </div>
            <h2
              id="faq-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight leading-[1.18]"
            >
              {FAQ_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-[1.7] max-w-[46ch]">
              {FAQ_CONTENT.subheading}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenInquiry('Specific Question for Consulting Team')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#F5F8FC] hover:bg-[#0869C8] text-[#0869C8] hover:text-white border border-[#0869C8]/25 text-sm font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-2"
              >
                Ask a Specific Question
              </button>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_CONTENT.items.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      id={`faq-trigger-${faq.id}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] rounded-md"
                    >
                      <span
                        className={`font-heading text-base sm:text-[17px] font-semibold transition-colors duration-200 ${
                          isOpen ? 'text-[#0869C8]' : 'text-[#07172F] group-hover:text-[#0869C8]'
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#36A82B]/12 text-[#36A82B]'
                            : 'bg-[#F5F8FC] text-slate-500 group-hover:text-[#0869C8]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm sm:text-[15px] text-slate-600 leading-[1.72]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
