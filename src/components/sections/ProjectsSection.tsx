import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Globe,
  Grid,
  Maximize2,
  Orbit,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects';
import { PROFILE } from '../../data/portfolio';
import { RevealText, SectionLabel } from '../RevealText';
import { TiltCard } from '../TiltCard';
import { ProjectModal } from '../ProjectModal';
import { ProjectVisual } from '../ProjectVisual';
import { sceneState } from '../three/scrollState';

export function ProjectsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'orbital' | 'grid'>('orbital');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const stageRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) =>
          p.categories.includes(activeCategory as Exclude<ProjectCategory, 'All'>)
        );

  const safeIndex = filtered.length ? activeIndex % filtered.length : 0;

  // Sync focused orbital project directly to the background Three.js 3D ring!
  useEffect(() => {
    const focused = filtered[safeIndex];
    if (focused) {
      const globalIdx = PROJECTS.findIndex((p) => p.id === focused.id);
      sceneState.activeProjectIndex = globalIdx >= 0 ? globalIdx : 0;
    }
  }, [filtered, safeIndex]);

  // Reset index when category changes
  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % filtered.length);

  // Keyboard navigation on orbital stage
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (viewMode !== 'orbital') return;
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  // Compute circular signed offset from focused index
  const getOffset = (idx: number) => {
    const len = filtered.length;
    if (!len) return 0;
    let diff = idx - safeIndex;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  };

  const focusedProject = filtered[safeIndex];

  return (
    <section
      id="projects"
      onKeyDown={onKeyDown}
      className="relative overflow-hidden border-t border-white/[0.08] bg-transparent px-6 py-24 md:px-10 md:py-36 lg:px-14"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="02" label="3D Orbital Project Gallery" />
            <RevealText
              text="THINGS I'VE BUILT."
              as="h2"
              italicWord="BUILT"
              reducedMotion={reducedMotion}
              className="font-display text-[clamp(2.4rem,5.6vw,4.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F2EE]"
            />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B4B6AE] sm:text-base">
              All {PROJECTS.length} verified public repositories orbiting around
              the core from{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-[#B8FF2C] underline decoration-[#B8FF2C]/45 underline-offset-4 transition-colors hover:text-white"
              >
                github.com/{PROFILE.githubHandle}
              </a>
              .
            </p>
          </div>

          {/* View Mode Toggle: Orbital 3D vs All Grid */}
          <div className="flex items-center gap-2 rounded-full border border-white/12 bg-[#0c0d0c]/75 p-1 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setViewMode('orbital')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                viewMode === 'orbital'
                  ? 'bg-[#B8FF2C] font-semibold text-[#080808]'
                  : 'text-[#969891] hover:text-[#F2F2EE]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              Orbital 3D
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#B8FF2C] font-semibold text-[#080808]'
                  : 'text-[#969891] hover:text-[#F2F2EE]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              All Grid
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2 border-b border-white/[0.1] pb-5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'text-[#080808]'
                    : 'border border-white/12 bg-[#0b0c0b]/60 text-[#969891] backdrop-blur-md hover:border-white/30 hover:text-[#F2F2EE]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#B8FF2C]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* ORBITAL 3D CIRCULAR GALLERY */}
        {viewMode === 'orbital' && focusedProject && (
          <div className="mt-12">
            <div
              ref={stageRef}
              className="relative mx-auto h-[490px] w-full max-w-6xl select-none sm:h-[520px]"
              style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
            >
              {filtered.map((project, idx) => {
                const offset = getOffset(idx);
                const absOffset = Math.abs(offset);
                // Keep nearest 5 cards smoothly rendered for clarity & speed
                const visible = absOffset <= 2;
                const isFocused = offset === 0;

                const translateX = offset * 300;
                const translateZ = isFocused ? 0 : -absOffset * 185;
                const rotateY = offset * -26;
                const scale = isFocused ? 1 : absOffset === 1 ? 0.8 : 0.64;
                const opacity = !visible
                  ? 0
                  : isFocused
                  ? 1
                  : absOffset === 1
                  ? 0.56
                  : 0.24;

                return (
                  <motion.div
                    key={project.id}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY: reducedMotion ? 0 : rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.68,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => {
                      if (!isFocused) {
                        setActiveIndex(idx);
                      } else {
                        setSelectedProject(project);
                      }
                    }}
                    style={{
                      zIndex: 30 - absOffset * 10,
                      pointerEvents: visible ? 'auto' : 'none',
                      transformStyle: 'preserve-3d',
                    }}
                    className="absolute left-1/2 top-0 w-[86vw] max-w-[440px] -translate-x-1/2 cursor-pointer"
                  >
                    <article
                      className={`group flex h-[470px] flex-col justify-between rounded-3xl border p-5 backdrop-blur-xl transition-colors sm:h-[495px] sm:p-6 ${
                        isFocused
                          ? 'border-[#B8FF2C]/55 bg-[#0e100e]/88 shadow-[0_36px_90px_rgba(0,0,0,0.72),0_0_45px_rgba(184,255,44,0.1)]'
                          : 'border-white/12 bg-[#0b0c0b]/70 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <ProjectVisual project={project} />

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {project.categories.map((cat) => (
                              <span
                                key={cat}
                                className="rounded-full border border-[#B8FF2C]/30 bg-[#B8FF2C]/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8FF2C]"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                          {project.liveUrl && (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5CE0B8]">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#5CE0B8]" />
                              Live
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F2F2EE] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 font-serif text-base italic text-[#969891]">
                          {project.tagline}
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#B4B6AE] sm:text-sm">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            Code
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#B8FF2C] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#080808]"
                            >
                              <Globe className="h-3.5 w-3.5" />
                              Demo
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C7C8C2] transition-colors hover:text-[#B8FF2C]"
                        >
                          <Maximize2 className="h-3 w-3" />
                          Details
                        </button>
                      </div>
                    </article>
                  </motion.div>
                );
              })}
            </div>

            {/* Orbital Controls Bar */}
            <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C7C8C2]">
                <span className="text-[#B8FF2C]">
                  {String(safeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-[#62645E]">/</span>
                <span>{String(filtered.length).padStart(2, '0')}</span>
                <span className="ml-2 truncate max-w-[180px] text-[10px] uppercase tracking-[0.16em] text-[#969891]">
                  {focusedProject.repoName}
                </span>
              </div>

              {/* Dots */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {filtered.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Focus project ${p.title}`}
                    onClick={() => setActiveIndex(i)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      i === safeIndex
                        ? 'w-7 bg-[#B8FF2C]'
                        : 'w-1.5 bg-white/25 hover:bg-white/55'
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b0c0b]/75 text-[#F2F2EE] backdrop-blur-md transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b0c0b]/75 text-[#F2F2EE] backdrop-blur-md transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GRID VIEW (All Repositories) */}
        {viewMode === 'grid' && (
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: false, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : Math.min(0.2, (idx % 3) * 0.05),
                  }}
                >
                  <TiltCard disabled={reducedMotion} intensity={5} className="h-full">
                    <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0f0d]/82 p-5 backdrop-blur-xl transition-colors hover:border-[#B8FF2C]/45 sm:p-6">
                      <div>
                        <ProjectVisual project={project} />
                        <h3 className="mt-4 font-display text-xl font-bold text-[#F2F2EE] transition-colors group-hover:text-[#B8FF2C]">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-serif text-base italic text-[#969891]">
                          {project.tagline}
                        </p>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#B4B6AE]">
                          {project.description}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2EE] hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            Code
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[#B8FF2C] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#080808]"
                            >
                              <Globe className="h-3.5 w-3.5" />
                              Demo
                            </a>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.14em] text-[#C7C8C2] hover:text-[#B8FF2C]"
                        >
                          Inspect ↗
                        </button>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Explore All CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-[#B8FF2C]/45 bg-[#0b0c0b]/70 px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#F2F2EE] backdrop-blur-xl transition-all duration-300 hover:border-[#B8FF2C] hover:bg-[#B8FF2C] hover:text-[#080808]"
          >
            EXPLORE ALL PROJECTS
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
