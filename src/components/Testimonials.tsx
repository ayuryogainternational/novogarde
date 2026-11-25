import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/insurance';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SAMPLE_TESTIMONIALS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Show 3 visible cards on desktop wrapping smoothly around activeIndex
  const visibleIndices = [
    activeIndex,
    (activeIndex + 1) % total,
    (activeIndex + 2) % total,
  ];

  return (
    <section
      id="testimonials"
      className="bg-white py-16 sm:py-20"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#DDA52F]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
              Sample Feedback – Development Preview
            </span>
            <h2
              id="testimonials-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
            >
              What Our Customers Say
            </h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">
              Sample review cards shown for layout demonstration until verified
              client feedback is published.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#062653] transition-colors hover:border-[#062653] hover:bg-[#F5F7FA]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#062653] transition-colors hover:border-[#062653] hover:bg-[#F5F7FA]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          {visibleIndices.map((idx, position) => {
            const item = SAMPLE_TESTIMONIALS[idx];
            const visibilityClass =
              position === 1
                ? 'hidden md:flex'
                : position === 2
                  ? 'hidden lg:flex'
                  : 'flex';

            return (
              <article
                key={`${item.id}-${position}`}
                className={`${visibilityClass} flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 shadow-xs transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars (sample)`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#DDA52F] text-[#DDA52F]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B]">
                      Sample Content
                    </span>
                  </div>

                  <Quote
                    className="mt-4 h-6 w-6 text-[#DDA52F]/70"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-sm leading-relaxed text-[#062653]">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#062653] text-xs font-bold text-[#DDA52F]">
                    {item.customerName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#062653]">
                      {item.customerName}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {item.categoryLabel} &middot; {item.location}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dot indicators */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Select testimonial slide"
        >
          {SAMPLE_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`View sample testimonial ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                activeIndex === idx
                  ? 'w-7 bg-[#062653]'
                  : 'w-2.5 bg-slate-300 hover:bg-[#DDA52F]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
