import { APPROACH_POINTS, MEDIA_ASSETS } from '../data/siteContent';
import { OptimizedImage } from './OptimizedImage';
import { Reveal } from './Reveal';

export function IntroSection() {
  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="section-defer border-b border-[#DDDCD6] bg-[#F7F7F5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy & 6-point Approach */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <Reveal>
                <p className="text-sm font-medium text-[#234232]">
                  Design and Build Studio
                </p>
              </Reveal>

              <Reveal delay={70}>
                <h2
                  id="intro-heading"
                  className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#181A19]"
                >
                  More Than a Garden. A Space to Live In.
                </h2>
              </Reveal>

              <Reveal delay={130}>
                <p className="mt-6 max-w-[62ch] text-base leading-[1.7] text-[#4B524E]">
                  Every garden has its own possibilities. Whether you’re looking for a place to relax, entertain, spend time with family or enjoy the outdoors, we bring design and construction together to create a space that works around you.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 border-t border-[#DDDCD6]">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {APPROACH_POINTS.map((point, idx) => (
                  <Reveal
                    key={point.index}
                    delay={Math.min(idx * 55, 280)}
                    className={`border-b border-[#DDDCD6] py-5 ${
                      idx % 2 === 0 ? 'sm:pr-6' : 'sm:pl-6 sm:border-l sm:border-[#DDDCD6]'
                    }`}
                  >
                    <span className="text-xs font-medium tabular-nums text-[#8C7A5B]">
                      {point.index}
                    </span>
                    <h3 className="mt-1.5 font-sans text-[15px] font-semibold leading-snug text-[#181A19]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B524E]">
                      {point.detail}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Framed Architectural Photography */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <Reveal variant="scale" delay={100} className="group flex-1">
              <OptimizedImage
                src={MEDIA_ASSETS.tieredGardenLighting.src}
                alt={MEDIA_ASSETS.tieredGardenLighting.alt}
                width={MEDIA_ASSETS.tieredGardenLighting.width}
                height={MEDIA_ASSETS.tieredGardenLighting.height}
                containerClassName="h-full w-full"
                zoomOnGroupHover
              />
            </Reveal>

            <Reveal delay={180}>
              <div className="flex flex-col gap-3 border-t border-[#DDDCD6] pt-5 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-sm font-medium text-[#181A19]">
                  From first sketches to completed groundworks and planting
                </p>
                <p className="text-xs text-[#4B524E] shrink-0">
                  Hard &amp; soft landscaping under one roof
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
