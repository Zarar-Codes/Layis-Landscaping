import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, SHOW_GARDEN_FEATURES } from '../data/siteContent';
import { OptimizedImage } from './OptimizedImage';
import { Reveal } from './Reveal';

interface ShowGardenSectionProps {
  onArrangeVisit: () => void;
}

export function ShowGardenSection({ onArrangeVisit }: ShowGardenSectionProps) {
  return (
    <section
      id="show-garden"
      aria-labelledby="show-garden-heading"
      className="section-defer bg-[#181A19] py-20 text-[#F7F7F5] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Heading */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-medium tracking-[0.02em] text-[#B7C9BE]">
                Wigginton Show Garden · Visits by Prior Arrangement
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h2
                id="show-garden-heading"
                className="mt-3 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FFFFFF]"
              >
                See What’s Possible.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={130}>
              <p className="max-w-[54ch] text-base leading-[1.7] text-[#D7D6CF]">
                Our show garden in Wigginton brings together a range of outdoor features and landscaping details, helping visitors explore different ideas, materials and finishes in person for their own garden.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Panoramic Photography */}
        <Reveal variant="scale" delay={140} className="group mt-12">
          <OptimizedImage
            src={MEDIA_ASSETS.showGardenKitchen.src}
            alt={MEDIA_ASSETS.showGardenKitchen.alt}
            width={MEDIA_ASSETS.showGardenKitchen.width}
            height={MEDIA_ASSETS.showGardenKitchen.height}
            containerClassName="w-full"
            sizes="(max-width: 1280px) 100vw, 1280px"
            zoomOnGroupHover
          />
        </Reveal>

        {/* Confirmed Features & Appointment Guidance */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="font-sans text-sm font-semibold tracking-[0.02em] text-[#FFFFFF]">
                Features Demonstrated in the Show Garden
              </h3>
            </Reveal>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {SHOW_GARDEN_FEATURES.map((feature, idx) => (
                <Reveal
                  key={feature}
                  as="li"
                  delay={Math.min(idx * 40, 260)}
                  className="flex items-start gap-3 border-b border-white/10 pb-3.5 text-sm leading-relaxed text-[#E3E1D8]"
                >
                  <span className="tabular-nums text-xs text-[#8C7A5B] mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{feature}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between bg-[#212422] p-7 sm:p-9 lg:col-span-5 border border-white/10">
            <div>
              <Reveal>
                <p className="text-xs font-medium text-[#B7C9BE]">
                  Visiting Arrangements
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#FFFFFF]">
                  Explore Materials and Ideas in Person
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#D7D6CF]">
                  Viewing the Wigginton show garden is arranged directly with our team so we can confirm availability, share directions and walk through the finishes relevant to your own garden brief.
                </p>
              </Reveal>
            </div>

            <Reveal delay={120} className="mt-8">
              <button
                type="button"
                onClick={onArrangeVisit}
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#F7F7F5] px-7 py-3.5 text-sm font-medium text-[#181A19] transition-colors duration-150 hover:bg-[#FFFFFF] whitespace-nowrap cursor-pointer"
              >
                <span>Arrange a Show Garden Visit</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <p className="mt-3 text-xs text-[#A7A9A6]">
                Private appointments only · Location details provided upon booking confirmation.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
