import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/resumeData';
import { filterProjects } from '../utils/portfolioLogic';
import ProjectVisual from './ProjectVisuals';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All (5)' },
  { id: 'analytics', label: 'Power BI & Analytics (3)' },
  { id: 'robotics', label: 'Robotics & IoT (2)' },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const gridClass =
    activeFilter === 'all'
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
      : activeFilter === 'analytics'
        ? 'grid-cols-1 md:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';

  const modalNode =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(event) => event.stopPropagation()}
                  className="crimson-glass-active relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
                >
                  {/* High-contrast close button */}
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelectedProject(null)}
                    className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-white transition-colors hover:border-[#EF233C] hover:bg-[#EF233C]"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="border-b border-white/10">
                    <ProjectVisual visualType={selectedProject.visualType} expanded />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-semibold text-[#FF5266]">
                        {selectedProject.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.stack.join(' / ')}</span>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mt-2.5 font-display text-2xl font-bold text-white sm:text-[1.75rem]"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.summary}
                    </p>

                    {/* Metrics row */}
                    <div className="mt-5 grid grid-cols-3 gap-4 border-y border-white/10 py-3.5">
                      {selectedProject.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="text-[11px] text-zinc-400">{metric.label}</p>
                          <p className="mt-0.5 font-display text-base font-bold text-white">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Key deliverables */}
                    <div className="mt-5">
                      <h4 className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                        Key Deliverables &amp; Engineering Highlights
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.impactPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#EF233C]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="min-h-[42px] rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                      >
                        Close
                      </button>
                      <a
                        href="#contact"
                        onClick={() => setSelectedProject(null)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#EF233C] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ff2e4c] whitespace-nowrap shrink-0"
                      >
                        <span>Discuss This Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Video-matched centered heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
            Selected Engineering Work
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            PROJECT<span className="text-[#EF233C]">S</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 lg:text-lg">
            Interactive Power BI executive intelligence dashboards, autonomous
            braking hardware, and Smart India Hackathon interface systems.
          </p>

          {/* Separate curved filter tiles */}
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[46px] rounded-2xl border px-6 py-3 text-xs font-semibold transition-all duration-200 sm:text-sm whitespace-nowrap shrink-0 ${
                    isSelected
                      ? '-translate-y-0.5 border-[#FF5266]/80 bg-gradient-to-br from-[#EF233C] to-[#D91632] text-white shadow-[0_8px_28px_rgba(239,35,60,0.48)]'
                      : 'crimson-glass border-white/12 text-zinc-300 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:bg-[#EF233C]/12 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3D Perspective Fan-In Project Grid (matching 00:12–00:17 of the reference video) */}
        <div
          data-testid="projects-grid"
          className={`perspective-stage mt-12 grid gap-7 lg:mt-14 lg:gap-8 ${gridClass}`}
        >
          {visibleProjects.map((project, index) => {
            const spanClass =
              activeFilter === 'all'
                ? index < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : '';

            const initialRotateY = (index - (visibleProjects.length - 1) / 2) * -12;

            return (
              <motion.article
                key={`${activeFilter}-${project.id}`}
                initial={{
                  opacity: 0,
                  y: 36,
                  rotateY: initialRotateY,
                  scale: 0.92,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`ios-notification-glass group flex flex-col overflow-hidden rounded-[28px] transition-all duration-300 hover:-translate-y-1.5 ${spanClass}`}
              >
                {/* Subtle smoked-glass top specular edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent transition-opacity duration-300 group-hover:via-[#EF233C]/50"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative z-10 flex h-full w-full flex-col text-left focus-visible:outline-none"
                >
                  {/* Visual preview with crisp hover zoom */}
                  <div className="relative w-full overflow-hidden border-b border-white/[0.08]">
                    <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual visualType={project.visualType} />
                    </div>
                  </div>

                  {/* Card body (zero-pill unboxed metadata with dot separators) */}
                  <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-zinc-400 lg:text-sm">
                        <span className="font-medium text-[#FF5266]">
                          {project.categoryLabel}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FF5266] lg:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400 lg:text-base">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                      <p className="truncate text-xs text-zinc-400 lg:text-sm">
                        {project.stack.join(' · ')}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors group-hover:text-[#FF5266] lg:text-sm">
                        <span>Details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {modalNode}
    </section>
  );
}
