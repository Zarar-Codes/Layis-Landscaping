import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONTACT } from '../data/siteContent';
import { useHeroParallax } from '../hooks/useScrollReveal';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const parallaxRef = useHeroParallax();

  return (
    <section
      id="home"
      aria-label="Layis Landscaping introduction"
      className="relative isolate flex min-h-[92vh] lg:min-h-[96vh] w-full items-end overflow-hidden bg-[#181A19] text-[#F7F7F5]"
    >
      {/* Full-bleed LCP Hero Photograph with subtle desktop-only passive parallax */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <img
          src={MEDIA_ASSETS.heroGarden.src}
          alt={MEDIA_ASSETS.heroGarden.alt}
          width={MEDIA_ASSETS.heroGarden.width}
          height={MEDIA_ASSETS.heroGarden.height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured multi-stop scrim guaranteeing WCAG AA readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111312]/88 via-[#111312]/48 to-[#111312]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111312]/65 via-[#111312]/25 to-transparent"
        />
      </div>

      {/* Editorial Foreground Content */}
      <div className="mx-auto w-full max-w-[1360px] px-5 pt-28 pb-12 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
        <div className="max-w-3xl">
          <p className="hero-enter text-sm font-medium tracking-[0.04em] text-[#E3E1D8]">
            <span>{SITE_CONTACT.locationShort}</span>
            <span aria-hidden="true" className="mx-2.5 text-[#8C7A5B]">
              ·
            </span>
            <span>Garden Design &amp; Construction</span>
          </p>

          <h1 className="hero-enter hero-enter-delay-1 mt-4 font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#FFFFFF]">
            Outdoor Spaces Designed Around the Way You Live.
          </h1>

          <p className="hero-enter hero-enter-delay-2 mt-6 max-w-[60ch] text-base leading-[1.68] text-[#E6E5DF] sm:text-lg">
            From considered garden design to complete landscaping and construction, Layis Landscaping creates beautiful outdoor spaces tailored to your property, lifestyle and vision.
          </p>

          <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex min-h-[48px] items-center gap-2.5 bg-[#F7F7F5] px-7 py-3.5 text-sm font-medium text-[#181A19] transition-colors duration-150 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start Your Garden Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#our-work"
              className="group inline-flex min-h-[48px] items-center gap-2.5 border border-[#F7F7F5]/45 bg-[#181A19]/35 px-7 py-3.5 text-sm font-medium text-[#F7F7F5] backdrop-blur-xs transition-colors duration-150 hover:border-[#F7F7F5] hover:bg-[#181A19]/60 whitespace-nowrap shrink-0"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Quiet positioning bar */}
        <div className="hero-enter hero-enter-delay-3 mt-14 border-t border-white/20 pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-[#D7D6CF]">
          <p className="font-medium text-[#F7F7F5]">
            Beautiful Gardens. Thoughtfully Designed. Expertly Built.
          </p>
          <p className="text-[#D7D6CF]">
            Hard &amp; Soft Landscaping · Bespoke Outdoor Kitchens · Show Garden in Wigginton
          </p>
        </div>
      </div>
    </section>
  );
}
