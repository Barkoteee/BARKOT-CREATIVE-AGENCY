import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/studioData';

interface PortfolioGridProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Brand Identity',
  'Art Direction',
  'Packaging',
];

export default function PortfolioGrid({ onSelectProject }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-10 bg-white dark:bg-[#0D0F16] border-y border-black/[0.04] dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1640px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* Left Editorial Index & Interactive Discipline Filter */}
          <div className="xl:col-span-3 xl:sticky xl:top-28 space-y-5 sm:space-y-6">
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-2.5 text-xs sm:text-[13px] font-semibold text-[#111216] dark:text-zinc-200">
                <span
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#DF2734] rounded-[2px]"
                  aria-hidden="true"
                />
                <span>Selected Works</span>
                <span className="text-zinc-400 dark:text-zinc-500 font-mono text-[11px] sm:text-xs tabular-nums">
                  · {String(visibleProjects.length).padStart(2, '0')} Curated
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl xl:text-[36px] font-bold text-[#111216] dark:text-white leading-[1.12] tracking-tight text-balance">
                Brand systems built to command attention.
              </h2>

              <p className="text-[13.5px] sm:text-[14.5px] text-[#52525B] dark:text-zinc-400 leading-relaxed max-w-md">
                Identity architecture, packaging, and visual direction crafted to stay unmistakable across screens, shelves, and social feeds.
              </p>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex xl:flex flex-wrap items-center gap-1 p-1 sm:p-1.5 bg-[#FAFAFA] dark:bg-[#141722] border border-black/[0.06] dark:border-white/10 rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <motion.button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3 py-1.5 sm:py-2 text-[11.5px] sm:text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734] ${
                      selected
                        ? 'text-white'
                        : 'text-[#52525B] hover:text-[#111216] dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-[#0E1017] dark:bg-[#DF2734] rounded-lg shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </motion.button>
                );
              })}
            </div>

            <p className="hidden xl:block text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed pt-1">
              Select any moodboard to inspect the full case study, color system, and project deliverables.
            </p>
          </div>

          {/* Right Curated Gallery */}
          <div className="xl:col-span-9">
            {visibleProjects.length === 1 ? (
              /* Single-Project Editorial Spotlight when filtered */
              (() => {
                const project = visibleProjects[0];
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    layout
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    onClick={() => onSelectProject(project)}
                    className="group w-full text-left bg-[#FAFAFA] dark:bg-[#131620] rounded-[24px] sm:rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-6 hover:border-[#DF2734]/40 dark:hover:border-[#DF2734]/50 hover:shadow-[0_24px_60px_-20px_rgba(223,39,52,0.2)] transition-all duration-300 cursor-pointer flex flex-col md:flex-row gap-6 md:gap-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
                  >
                    <div className="relative w-full max-w-[260px] sm:max-w-[290px] aspect-[4/5] shrink-0 rounded-[18px] overflow-hidden ring-1 ring-black/[0.08] dark:ring-white/[0.14] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.28)] dark:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.75)] bg-white dark:bg-[#0E1017]">
                      {!failedImages[project.id] ? (
                        <img
                          src={project.image}
                          srcSet={`${project.image} 960w, ${project.imageHiRes ?? project.image} 1440w`}
                          sizes="(max-width: 640px) 260px, 290px"
                          alt={project.imageAlt}
                          width={960}
                          height={1200}
                          loading="eager"
                          decoding="async"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#0E1017] to-[#1E2230] text-white">
                          <Layers className="w-6 h-6 text-[#DF2734] mb-2" aria-hidden="true" />
                          <span className="font-bold text-xs">{project.title}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-4 w-full">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B] dark:text-zinc-400">
                        <span className="font-mono font-bold text-[#DF2734] tabular-nums">01</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#111216] dark:text-zinc-200 font-semibold">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#111216] dark:text-white tracking-tight group-hover:text-[#DF2734] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#52525B] dark:text-zinc-400 leading-relaxed max-w-2xl">
                          {project.outcome}
                        </p>
                      </div>

                      {/* Brand Color Palette Strip */}
                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        {project.palette.map((swatch) => (
                          <div key={swatch.hex} className="inline-flex items-center gap-2 text-xs">
                            <span
                              className="w-4 h-4 rounded-full ring-1 ring-black/15 dark:ring-white/20 shrink-0"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <span className="font-medium text-[#111216] dark:text-zinc-200">
                              {swatch.name}
                            </span>
                            <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                              {swatch.hex}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {project.deliverables.map((item, idx) => (
                            <span key={item} className="inline-flex items-center gap-2.5">
                              <span>{item}</span>
                              {idx < project.deliverables.length - 1 && (
                                <span aria-hidden="true">·</span>
                              )}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-2 text-xs font-bold text-[#111216] dark:text-white group-hover:text-[#DF2734] shrink-0 transition-colors">
                          <span>Inspect Board</span>
                          <span className="w-8 h-8 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-white/5 flex items-center justify-center group-hover:bg-[#DF2734] group-hover:border-[#DF2734] group-hover:text-white transition-all">
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })()
            ) : (
              /* Balanced 3-Column Architectural Specimen Cards (Full-Bleed Upright 4:5 Framing) */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {visibleProjects.map((project, index) => (
                  <motion.button
                    key={project.id}
                    type="button"
                    layout
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => onSelectProject(project)}
                    className="group relative w-full max-w-[340px] mx-auto sm:max-w-none text-left bg-[#FAFAFA] dark:bg-[#131620] rounded-[22px] sm:rounded-[26px] border border-black/[0.06] dark:border-white/[0.08] p-3 sm:p-3.5 hover:border-[#DF2734]/40 dark:hover:border-[#DF2734]/50 hover:shadow-[0_22px_50px_-18px_rgba(223,39,52,0.22)] dark:hover:shadow-[0_24px_55px_-20px_rgba(223,39,52,0.3)] transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
                  >
                    {/* Subtle brand-matched ambient rim glow on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-0 group-hover:opacity-25 blur-3xl transition-opacity duration-500"
                      style={{ backgroundColor: project.accentHex }}
                    />

                    <div>
                      {/* Crisp Upright Full-Bleed 4:5 Moodboard Frame (Zero dead empty borders, zero tilt) */}
                      <div className="relative w-full aspect-[4/5] rounded-[15px] sm:rounded-[18px] overflow-hidden ring-1 ring-black/[0.08] dark:ring-white/[0.12] bg-white dark:bg-[#0E1017] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.2)] dark:shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
                        {!failedImages[project.id] ? (
                          <img
                            src={project.image}
                            srcSet={`${project.image} 960w, ${project.imageHiRes ?? project.image} 1440w`}
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                            alt={project.imageAlt}
                            width={960}
                            height={1200}
                            loading="eager"
                            decoding="async"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#0E1017] to-[#1E2230] text-white">
                            <Layers className="w-6 h-6 text-[#DF2734] mb-2" aria-hidden="true" />
                            <span className="font-bold text-xs">{project.title}</span>
                          </div>
                        )}

                        {/* Hover contrast scrim + crisp inspection cue */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />

                        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                          <span className="text-[11px] font-semibold tracking-wide text-white">
                            Inspect Case Study
                          </span>
                          <span className="w-7 h-7 rounded-full bg-[#DF2734] text-white flex items-center justify-center shadow-md">
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>

                      {/* Editorial Metadata & Title */}
                      <div className="pt-3.5 px-1 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#52525B] dark:text-zinc-400">
                          <span className="font-mono font-bold text-[#DF2734] tabular-nums">
                            0{index + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#111216] dark:text-zinc-200">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="text-[16px] sm:text-[17px] font-bold text-[#111216] dark:text-white tracking-tight truncate group-hover:text-[#DF2734] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-[12.5px] sm:text-[13px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    {/* Footer Color System Swatches + Action Cue */}
                    <div className="mt-3.5 pt-3 px-1 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center -space-x-1" aria-hidden="true">
                          {project.palette.map((swatch) => (
                            <span
                              key={swatch.hex}
                              title={swatch.name}
                              className="w-3.5 h-3.5 rounded-full ring-2 ring-[#FAFAFA] dark:ring-[#131620] shadow-xs"
                              style={{ backgroundColor: swatch.hex }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 truncate">
                          {project.palette[0]?.name}
                        </span>
                      </div>

                      <span className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 text-[#111216] dark:text-white flex items-center justify-center shrink-0 group-hover:bg-[#DF2734] group-hover:text-white group-hover:border-[#DF2734] transition-all duration-200">
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
