import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteContent';
import { OptimizedImage } from './OptimizedImage';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (category: PortfolioCategory) => void;
  onEnquireProject: (projectType: string, note: string) => void;
}

export function PortfolioSection({
  activeCategory,
  onCategoryChange,
  onEnquireProject,
}: PortfolioSectionProps) {
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  const activeIndex = lightboxId
    ? filteredProjects.findIndex((p) => p.id === lightboxId)
    : -1;
  const activeProject: PortfolioProject | null =
    activeIndex >= 0 ? filteredProjects[activeIndex] : null;

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxId(null);
      } else if (event.key === 'ArrowRight' && filteredProjects.length > 1) {
        const nextIdx = (activeIndex + 1) % filteredProjects.length;
        setLightboxId(filteredProjects[nextIdx].id);
      } else if (event.key === 'ArrowLeft' && filteredProjects.length > 1) {
        const prevIdx =
          (activeIndex - 1 + filteredProjects.length) % filteredProjects.length;
        setLightboxId(filteredProjects[prevIdx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject, activeIndex, filteredProjects]);

  const getGridSpan = (index: number, total: number) => {
    if (total === 1) return 'lg:col-span-12';
    if (total === 2) return 'lg:col-span-6';
    const pattern = index % 4;
    if (pattern === 0) return 'lg:col-span-7';
    if (pattern === 1) return 'lg:col-span-5';
    if (pattern === 2) return 'lg:col-span-5';
    return 'lg:col-span-7';
  };

  return (
    <section
      id="our-work"
      aria-labelledby="portfolio-heading"
      className="section-defer border-b border-[#DDDCD6] bg-[#F7F7F5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-medium text-[#234232]">
                Selected Landscaping Portfolio
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h2
                id="portfolio-heading"
                className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#181A19]"
              >
                A Closer Look at Our Work.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <p className="max-w-[54ch] text-base leading-[1.68] text-[#4B524E]">
                Explore how levels, stonework, timber structures, outdoor kitchens and planting come together across different residential gardens. Select any project to inspect materials and construction details.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Portfolio Filter Bar */}
        <Reveal delay={150} className="mt-10">
          <div
            role="tablist"
            aria-label="Filter projects by landscaping discipline"
            className="flex flex-wrap gap-2 border-y border-[#DDDCD6] py-4"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#234232] text-[#F7F7F5]'
                      : 'bg-[#FFFFFF] text-[#4B524E] hover:bg-[#EDECE8] hover:text-[#181A19]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetrical Editorial Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              variant="up"
              delay={Math.min((idx % 2) * 85, 160)}
              className={`${getGridSpan(idx, filteredProjects.length)}`}
            >
              <article className="group flex h-full flex-col bg-[#FFFFFF] border border-[#DDDCD6]/90 transition-colors duration-200 hover:border-[#8C7A5B]/70">
                <button
                  type="button"
                  onClick={() => setLightboxId(project.id)}
                  aria-label={`Inspect project details for ${project.title}`}
                  className="relative block w-full text-left overflow-hidden cursor-pointer focus-visible:outline-offset-[-3px]"
                >
                  <OptimizedImage
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    containerClassName="w-full"
                    zoomOnGroupHover
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center bg-[#181A19]/80 text-[#F7F7F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B524E]">
                      <span className="text-[#234232]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.setting}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-[clamp(1.55rem,2.2vw,2rem)] font-medium leading-[1.15] text-[#181A19]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.68] text-[#4B524E]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDCD6] pt-5">
                    <p className="text-xs text-[#4B524E]">
                      {project.materials.slice(0, 3).join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightboxId(project.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181A19] transition-colors duration-150 hover:text-[#234232] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Portfolio Bottom Consultation Strip */}
        <Reveal delay={120}>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#DDDCD6] pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl font-medium text-[#181A19]">
                Planning a project with similar stonework, levels or planting?
              </p>
              <p className="mt-1 text-sm text-[#4B524E]">
                Share your garden layout and ideas to arrange an initial conversation with our team.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onEnquireProject(
                  'Complete garden transformation',
                  'I would like to discuss a landscaping project inspired by your portfolio.'
                )
              }
              className="group inline-flex min-h-[48px] items-center gap-2 bg-[#234232] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Accessible Project Detail Lightbox */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#111312]/85 p-4 sm:p-6 lg:p-10 backdrop-blur-xs"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxId(null);
            }
          }}
        >
          <div className="panel-enter relative max-h-[92vh] w-full max-w-[1120px] overflow-y-auto bg-[#F7F7F5] text-[#181A19] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DDDCD6] bg-[#F7F7F5]/95 px-5 py-3.5 sm:px-8 backdrop-blur-xs">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4B524E]">
                <span className="text-[#234232]">{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.setting}</span>
                {filteredProjects.length > 1 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {activeIndex + 1} / {filteredProjects.length}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + filteredProjects.length) %
                          filteredProjects.length;
                        setLightboxId(filteredProjects[prevIdx].id);
                      }}
                      aria-label="Previous project"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#DDDCD6] text-[#181A19] transition-colors duration-150 hover:bg-[#EDECE8] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (activeIndex + 1) % filteredProjects.length;
                        setLightboxId(filteredProjects[nextIdx].id);
                      }}
                      aria-label="Next project"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#DDDCD6] text-[#181A19] transition-colors duration-150 hover:bg-[#EDECE8] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxId(null)}
                  aria-label="Close project lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center bg-[#181A19] text-[#F7F7F5] transition-colors duration-150 hover:bg-[#234232] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#181A19]">
                <OptimizedImage
                  src={activeProject.image.src}
                  alt={activeProject.image.alt}
                  width={activeProject.image.width}
                  height={activeProject.image.height}
                  priority
                  containerClassName="h-full w-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <h3
                    id="lightbox-project-title"
                    className="font-display text-3xl font-medium leading-[1.12] text-[#181A19]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.7] text-[#4B524E]">
                    {activeProject.summary}
                  </p>

                  <div className="mt-6 border-t border-[#DDDCD6] pt-5">
                    <p className="text-xs font-semibold text-[#181A19]">
                      Main Design Features
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {activeProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm leading-snug text-[#4B524E]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-[1px] w-3 shrink-0 bg-[#234232]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#DDDCD6] pt-5">
                    <p className="text-xs font-semibold text-[#181A19]">
                      Materials &amp; Construction Details
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B524E]">
                      {activeProject.materials.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#DDDCD6] pt-5">
                    <p className="text-xs font-semibold text-[#181A19]">
                      Project Outcome
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B524E]">
                      {activeProject.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#DDDCD6] pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const projectType = activeProject.enquiryProjectType;
                      const note = `Interested in a similar project: ${activeProject.title}.`;
                      setLightboxId(null);
                      onEnquireProject(projectType, note);
                    }}
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#234232] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors duration-150 hover:bg-[#1A3326] cursor-pointer"
                  >
                    <span>Enquire About a Similar Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
