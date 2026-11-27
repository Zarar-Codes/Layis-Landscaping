import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { SERVICE_CATEGORIES, type PortfolioCategory } from '../data/siteContent';
import { OptimizedImage } from './OptimizedImage';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onEnquireService: (projectType: string, note?: string) => void;
  onExplorePortfolioCategory: (category: PortfolioCategory) => void;
}

export function ServicesSection({
  onEnquireService,
  onExplorePortfolioCategory,
}: ServicesSectionProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('all');

  const visibleServices =
    selectedServiceId === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((item) => item.id === selectedServiceId);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-defer border-b border-[#DDDCD6] bg-[#FFFFFF] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-medium text-[#234232]">
                Our Landscaping Services
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h2
                id="services-heading"
                className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
              >
                Complete Garden Design, Construction and Planting.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <p className="max-w-[54ch] text-base leading-[1.68] text-[#4B524E]">
                Six clear disciplines covering everything from initial layouts and structural stonework to bespoke outdoor kitchens, timber structures and mature planting.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Category Filter Control */}
        <Reveal delay={150} className="mt-10">
          <div
            role="tablist"
            aria-label="Filter landscaping services"
            className="flex flex-wrap gap-2 border-y border-[#DDDCD6] py-4"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedServiceId === 'all'}
              onClick={() => setSelectedServiceId('all')}
              className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedServiceId === 'all'
                  ? 'bg-[#181A19] text-[#F7F7F5]'
                  : 'bg-[#F7F7F5] text-[#4B524E] hover:bg-[#EDECE8] hover:text-[#181A19]'
              }`}
            >
              All Six Services
            </button>
            {SERVICE_CATEGORIES.map((service) => {
              const active = selectedServiceId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#234232] text-[#F7F7F5]'
                      : 'bg-[#F7F7F5] text-[#4B524E] hover:bg-[#EDECE8] hover:text-[#181A19]'
                  }`}
                >
                  <span className="mr-1.5 tabular-nums opacity-70">{service.index}</span>
                  {service.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Six Editorial Service Showcases */}
        <div className="mt-12 divide-y divide-[#DDDCD6]">
          {visibleServices.map((service, idx) => {
            const imageFirst = idx % 2 === 1;
            const isProminent = Boolean(service.featured);

            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className={`py-14 sm:py-16 lg:py-20 first:pt-4 last:pb-0 ${
                  isProminent ? 'lg:py-24' : ''
                }`}
              >
                <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Photography Column */}
                  <div
                    className={`${
                      isProminent ? 'lg:col-span-7' : 'lg:col-span-6'
                    } ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <Reveal variant="scale" className="group h-full">
                      <OptimizedImage
                        src={service.image.src}
                        alt={service.image.alt}
                        width={service.image.width}
                        height={service.image.height}
                        containerClassName="h-full w-full"
                        zoomOnGroupHover
                      />
                    </Reveal>
                  </div>

                  {/* Editorial Content Column */}
                  <div
                    className={`flex flex-col justify-between ${
                      isProminent ? 'lg:col-span-5' : 'lg:col-span-6'
                    } ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div>
                      <Reveal>
                        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#4B524E]">
                          <span className="tabular-nums text-[#8C7A5B]">{service.index}</span>
                          <span aria-hidden="true">/</span>
                          <span className="text-[#234232]">{service.name}</span>
                        </div>
                      </Reveal>

                      <Reveal delay={60}>
                        <h3 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.01em] text-[#181A19]">
                          {service.heading}
                        </h3>
                      </Reveal>

                      <Reveal delay={110}>
                        <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[#4B524E]">
                          {service.description}
                        </p>
                      </Reveal>

                      <Reveal delay={150}>
                        <div className="mt-6 border-t border-[#DDDCD6] pt-5">
                          <p className="text-xs font-semibold tracking-[0.03em] text-[#181A19]">
                            Included in this service
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-y-2 gap-x-6 sm:grid-cols-2">
                            {service.included.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-snug text-[#4B524E]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-[1px] w-3 shrink-0 bg-[#234232]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Reveal>

                      <Reveal delay={190}>
                        <p className="mt-6 bg-[#F7F7F5] px-5 py-4 text-sm leading-relaxed text-[#4B524E]">
                          <span className="font-semibold text-[#181A19]">Why it matters: </span>
                          {service.benefit}
                        </p>
                      </Reveal>
                    </div>

                    <Reveal delay={220} className="mt-7 flex flex-wrap items-center gap-4">
                      {service.portfolioFilter ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onExplorePortfolioCategory(service.portfolioFilter!)}
                            className="group inline-flex min-h-[44px] items-center gap-2 bg-[#234232] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{service.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onEnquireService(
                                service.enquiryProjectType,
                                `Enquiring about ${service.name.toLowerCase()}.`
                              )
                            }
                            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#181A19] underline decoration-[#8C7A5B] underline-offset-4 transition-colors duration-150 hover:text-[#234232] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Request a Patio Consultation
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onEnquireService(
                              service.enquiryProjectType,
                              `Enquiring about ${service.name.toLowerCase()}.`
                            )
                          }
                          className="group inline-flex min-h-[44px] items-center gap-2 bg-[#234232] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </button>
                      )}
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
