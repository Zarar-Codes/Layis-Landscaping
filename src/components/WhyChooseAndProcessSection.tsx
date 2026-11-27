import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES, WHY_CHOOSE_PILLARS } from '../data/siteContent';
import { Reveal } from './Reveal';

interface WhyChooseAndProcessSectionProps {
  onStartConversation: () => void;
}

export function WhyChooseAndProcessSection({
  onStartConversation,
}: WhyChooseAndProcessSectionProps) {
  return (
    <>
      {/* Section 12: Why Choose Layis Landscaping */}
      <section
        id="why-choose"
        aria-labelledby="why-choose-heading"
        className="section-defer border-b border-[#DDDCD6] bg-[#F7F7F5] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <p className="text-sm font-medium text-[#234232]">
                Why Homeowners Work With Us
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h2
                id="why-choose-heading"
                className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
              >
                Thoughtful Design. Practical Experience. Quality Workmanship.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 border-t border-[#DDDCD6] md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delay={idx * 70}
                className={`border-b border-[#DDDCD6] py-8 lg:py-10 ${
                  idx % 2 === 1 ? 'md:pl-8 md:border-l' : 'md:pr-8'
                } ${
                  idx > 0
                    ? 'lg:border-l lg:border-[#DDDCD6] lg:px-8'
                    : 'lg:pr-8 lg:pl-0'
                } ${idx === WHY_CHOOSE_PILLARS.length - 1 ? 'lg:pr-0' : ''}`}
              >
                <span className="text-xs font-medium tabular-nums text-[#8C7A5B]">
                  {pillar.index}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium leading-snug text-[#181A19]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#4B524E]">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 13: The Five-Stage Design and Build Process */}
      <section
        id="our-process"
        aria-labelledby="process-heading"
        className="section-defer border-b border-[#DDDCD6] bg-[#FFFFFF] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-sm font-medium text-[#234232]">
                  The Design and Build Process
                </p>
              </Reveal>
              <Reveal delay={70}>
                <h2
                  id="process-heading"
                  className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
                >
                  From Your First Idea to the Finished Garden.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <p className="max-w-[54ch] text-base leading-[1.68] text-[#4B524E]">
                  A clear, transparent five-stage journey that keeps layout decisions, material choices and site preparation straightforward from the outset.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal variant="line" delay={140} className="mt-12 h-[1px] w-full bg-[#234232]/25" />

          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal
                key={stage.index}
                as="li"
                delay={idx * 65}
                className="flex flex-col justify-between border-t border-[#DDDCD6] pt-6 lg:border-t-0 lg:pt-2"
              >
                <div>
                  <span className="font-display text-4xl font-medium tabular-nums leading-none text-[#234232]">
                    {stage.index}
                  </span>
                  <h3 className="mt-4 font-sans text-base font-semibold leading-snug text-[#181A19]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.68] text-[#4B524E]">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={200}>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#DDDCD6] bg-[#F7F7F5] p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-2xl">
                <p className="font-display text-2xl font-medium text-[#181A19]">
                  Ready to take the first step?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B524E]">
                  Get in touch to talk through your garden ideas and confirm arrangements for an initial discussion and site visit.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartConversation}
                className="group inline-flex min-h-[48px] items-center gap-2 bg-[#234232] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Arrange an Initial Conversation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
