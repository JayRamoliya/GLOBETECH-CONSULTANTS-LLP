import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS_CONTENT } from '../data/siteContent';

export function TestimonialsSection() {
  const items = TESTIMONIALS_CONTENT.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#36A82B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
              {TESTIMONIALS_CONTENT.eyebrow}
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#36A82B]" />
          </div>
          <h2
            id="testimonials-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
          >
            {TESTIMONIALS_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-[1.7]">
            {TESTIMONIALS_CONTENT.subheading}
          </p>
        </div>

        {/* Desktop 3-Card Interactive Grid with Active Focus Highlight */}
        <div className="mt-12 lg:mt-14 hidden lg:grid grid-cols-3 gap-7">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col justify-between rounded-2xl p-8 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-white border border-[#0869C8]/45 shadow-[0_18px_44px_rgba(8,105,200,0.10)] -translate-y-1'
                    : 'bg-[#F5F8FC]/70 border border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-6 ${
                      isActive ? 'bg-[#0869C8] text-white' : 'bg-white text-[#0869C8] border border-slate-200/80'
                    }`}
                  >
                    <Quote className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <blockquote className="text-[15px] text-slate-700 leading-[1.75]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200/80">
                  <p className="font-heading text-base font-semibold text-[#07172F]">
                    {item.clientName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {item.designation} <span aria-hidden="true">·</span> {item.organization}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile / Tablet Single-Card Animated Slider */}
        <div className="mt-10 lg:hidden">
          <AnimatePresence mode="wait">
            <motion.article
              key={items[activeIndex].id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-white border border-[#0869C8]/35 p-6 sm:p-8 shadow-[0_14px_34px_rgba(7,23,47,0.06)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0869C8] text-white flex items-center justify-center mb-5">
                <Quote className="w-5 h-5" aria-hidden="true" />
              </div>
              <blockquote className="text-base text-slate-700 leading-[1.75]">
                &ldquo;{items[activeIndex].quote}&rdquo;
              </blockquote>
              <div className="mt-6 pt-5 border-t border-slate-200/80">
                <p className="font-heading text-base font-semibold text-[#07172F]">
                  {items[activeIndex].clientName}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {items[activeIndex].designation} <span aria-hidden="true">·</span>{' '}
                  {items[activeIndex].organization}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Controls */}
        <div className="mt-9 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client testimonial"
            className="w-11 h-11 rounded-full border border-slate-200 bg-white hover:border-[#0869C8] hover:text-[#0869C8] text-[#07172F] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'w-8 bg-gradient-to-r from-[#0869C8] to-[#36A82B]'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client testimonial"
            className="w-11 h-11 rounded-full border border-slate-200 bg-white hover:border-[#0869C8] hover:text-[#0869C8] text-[#07172F] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
