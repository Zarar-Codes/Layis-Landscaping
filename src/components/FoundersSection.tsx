import { FOUNDERS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function FoundersSection() {
  return (
    <section
      id="about"
      aria-labelledby="founders-heading"
      className="section-defer border-b border-[#DDDCD6] bg-[#FFFFFF] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-medium text-[#234232]">
                About Layis Landscaping
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h2
                id="founders-heading"
                className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
              >
                The People Behind the Landscapes.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <p className="max-w-[54ch] text-base leading-[1.68] text-[#4B524E]">
                Founded by Christopher Ballard and Layton Dyer, Layis Landscaping brings together deep practical construction knowledge, formal garden design training and a sharp visual eye.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal variant="line" delay={140} className="mt-12 h-[1px] w-full bg-[#DDDCD6]" />

        {/* Two-Profile Editorial Composition */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {FOUNDERS.map((founder, idx) => (
            <Reveal
              key={founder.name}
              delay={idx * 100}
              className="flex flex-col justify-between border border-[#DDDCD6] bg-[#F7F7F5] p-7 sm:p-10"
            >
              <div>
                {/* Editorial Architectural Monogram Plate (authentic, no fabricated portraits) */}
                <div className="flex items-center justify-between border-b border-[#DDDCD6] pb-6">
                  <div className="flex items-center gap-5">
                    <div
                      aria-hidden="true"
                      className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#234232]/25 bg-[#234232] font-display text-2xl font-medium tracking-wider text-[#F7F7F5]"
                    >
                      {founder.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-medium leading-tight text-[#181A19]">
                        {founder.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#4B524E]">{founder.role}</p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-[15px] leading-[1.72] text-[#4B524E]">
                  {founder.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-[#DDDCD6] pt-6">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#181A19]">
                  Background &amp; Expertise
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {founder.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-snug text-[#4B524E]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-[1px] w-3.5 shrink-0 bg-[#234232]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
