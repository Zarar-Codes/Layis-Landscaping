import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { SERVICE_AREAS, TESTIMONIALS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function TestimonialsAndAreaSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TESTIMONIALS[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      {/* Section 14: Verified Customer Testimonials */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="section-defer border-b border-[#DDDCD6] bg-[#F7F7F5] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-sm font-medium text-[#234232]">
                  Client Testimonials &amp; Google Reviews
                </p>
              </Reveal>
              <Reveal delay={70}>
                <h2
                  id="testimonials-heading"
                  className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
                >
                  Good Gardens Leave a Lasting Impression.
                </h2>
              </Reveal>
            </div>
            <div className="flex items-center gap-2 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client testimonial"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#DDDCD6] bg-[#FFFFFF] text-[#181A19] transition-colors duration-150 hover:border-[#181A19] hover:bg-[#EDECE8] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-3 text-xs font-medium tabular-nums text-[#4B524E]">
                {String(activeIdx + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client testimonial"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#DDDCD6] bg-[#FFFFFF] text-[#181A19] transition-colors duration-150 hover:border-[#181A19] hover:bg-[#EDECE8] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Featured Editorial Quote Stage */}
          <Reveal delay={100} className="mt-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between border border-[#DDDCD6] bg-[#FFFFFF] p-8 sm:p-12 lg:col-span-7">
                <div key={current.id} className="panel-enter">
                  <p className="text-xs font-medium text-[#4B524E]">
                    <span className="text-[#234232]">{current.source}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{current.focus}</span>
                  </p>

                  <blockquote className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2.35rem)] italic font-medium leading-[1.32] text-[#181A19]">
                    “{current.quote}”
                  </blockquote>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-[#DDDCD6] pt-5">
                  <p className="text-sm font-semibold text-[#181A19]">{current.author}</p>
                  <p className="text-xs text-[#4B524E]">Verified Layis Landscaping client feedback</p>
                </div>
              </div>

              {/* Quiet Selectable Client Review Index */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-pressed={isActive}
                      className={`flex flex-col items-start justify-between border p-4 text-left transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#234232] bg-[#234232] text-[#F7F7F5]'
                          : 'border-[#DDDCD6] bg-[#FFFFFF] text-[#181A19] hover:border-[#8C7A5B]'
                      }`}
                    >
                      <span className="text-sm font-semibold leading-snug">
                        {item.author}
                      </span>
                      <span
                        className={`mt-1.5 text-xs ${
                          isActive ? 'text-[#D7D6CF]' : 'text-[#4B524E]'
                        }`}
                      >
                        {item.source} · {item.focus}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 15: Consistent Service Area */}
      <section
        id="service-area"
        aria-labelledby="service-area-heading"
        className="section-defer border-b border-[#DDDCD6] bg-[#FFFFFF] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-[#234232]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Service Area</span>
                </p>
              </Reveal>
              <Reveal delay={70}>
                <h2
                  id="service-area-heading"
                  className="mt-3 font-display text-[clamp(2rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#181A19]"
                >
                  Based in Tring. Creating Outdoor Spaces Across Hertfordshire and Surrounding Areas.
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-4 text-sm leading-[1.7] text-[#4B524E]">
                  Working primarily from our base in Tring and nearby Wigginton, we undertake residential garden design and construction projects across Hertfordshire and neighbouring Chiltern communities. Include your postcode in an enquiry and we will confirm coverage for your project.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#DDDCD6] border-y border-[#DDDCD6]">
                {SERVICE_AREAS.map((loc, idx) => (
                  <Reveal
                    key={loc.area}
                    delay={idx * 75}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <h3 className="font-display text-2xl font-medium text-[#181A19] sm:col-span-5">
                      {loc.area}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B524E] sm:col-span-7">
                      {loc.note}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
