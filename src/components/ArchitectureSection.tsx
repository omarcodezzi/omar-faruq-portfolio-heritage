import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/resume';
import { ProjectVisual } from './ProjectVisual';

type FilterTab = 'All' | ProjectCategory;

export const ArchitectureSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [fullSize, setFullSize] = useState(false);

  const portals = useMemo(
    () => PROJECTS.filter((p) => p.category === 'Portals & Apps'),
    []
  );
  const erps = useMemo(
    () => PROJECTS.filter((p) => p.category === 'ERP & FinTech'),
    []
  );
  const personal = useMemo(
    () => PROJECTS.filter((p) => p.category === 'Personal Projects'),
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setSlideIdx(0);
    setFullSize(false);
  };

  const renderGroup = (heading: string, items: ProjectItem[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <h3 className="font-mono-label text-xs font-bold tracking-[0.16em] text-[var(--color-gur)]">
            {heading}
          </h3>
          <span className="font-mono-label text-xs font-bold text-[var(--color-caramel)]">
            ({items.length})
          </span>
          <div className="h-px flex-1 bg-[var(--color-line)]" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((project) => (
            <div
              key={project.id}
              onClick={() => openModal(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(project);
                }
              }}
              className="card group cursor-pointer overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-caramel)] hover:shadow-md"
            >
              {/* Top 16:9 Preview */}
              <div className="relative border-b border-[var(--color-line)]">
                <ProjectVisual theme={project.visualTheme} />

                <span className="font-mono-label absolute left-3 top-3 z-20 rounded-full border border-[var(--color-line)] bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--color-gur)]">
                  {project.slides.length}{' '}
                  {project.slides.length === 1 ? 'blueprint' : 'blueprints'}
                </span>

                <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-label inline-flex items-center gap-1 rounded-full bg-[var(--color-caramel)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-gur)] hover:bg-[var(--color-caramel-2)]"
                    >
                      live
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                  {project.featured && (
                    <span className="font-mono-label rounded-full bg-[var(--color-gur)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f2c46d]">
                      featured
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-caramel)]">
                      {project.subtitle}
                    </span>
                    <h4 className="mt-1 font-head text-lg font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-clay)]">
                      {project.title}
                    </h4>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-caramel)]" />
                </div>

                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--color-line)] bg-[var(--color-tint-cream)] px-2.5 py-0.5 font-mono-label text-[10px] font-medium text-[var(--color-gur)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono-label px-1.5 text-[10px] text-[var(--color-muted)]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono-label inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-clay)] hover:underline"
                    >
                      Visit site
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const activeSlide = selectedProject
    ? selectedProject.slides[slideIdx] ?? selectedProject.slides[0]
    : null;

  return (
    <section id="architecture" className="wrap py-12 sm:py-16">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
            SYSTEM ARCHITECTURE
          </span>
          <h2 className="mt-1 font-head text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            Architecture showcase
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--color-muted)] sm:text-base">
            Enterprise platforms across civic governance, FinTech gateways, and ERPs—plus live personal products shipped to production.
          </p>
        </div>

        {/* Filter Pills (matching /checkout pill style) */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {(
            ['All', 'Portals & Apps', 'ERP & FinTech', 'Personal Projects'] as FilterTab[]
          ).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[var(--color-gur)] bg-[var(--color-gur)] text-[var(--color-cream)] shadow-sm'
                    : 'border-[var(--color-line)] bg-white text-[var(--color-ink)] hover:border-[var(--color-caramel)]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grids */}
      <div className="space-y-12">
        {(filter === 'All' || filter === 'Portals & Apps') &&
          renderGroup('PORTALS & APPLICATIONS', portals)}
        {(filter === 'All' || filter === 'ERP & FinTech') &&
          renderGroup('FINTECH & ENTERPRISE ERP', erps)}
        {(filter === 'All' || filter === 'Personal Projects') &&
          renderGroup('PERSONAL & LIVE PROJECTS', personal)}
      </div>

      {/* Interactive Modal */}
      {selectedProject &&
        activeSlide &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1a10]/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative max-h-[90vh] w-full overflow-y-auto rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-cream)] shadow-2xl transition-all ${
                fullSize ? 'max-w-5xl' : 'max-w-3xl'
              }`}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--color-line)] bg-[var(--color-cream)]/95 px-5 py-4 backdrop-blur-md">
                <div className="min-w-0">
                  <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-caramel)]">
                    {selectedProject.subtitle} · {selectedProject.period}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="truncate font-head text-lg font-bold text-[var(--color-gur)] sm:text-xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-caramel px-3.5 py-1.5 text-xs font-bold"
                    >
                      Visit Live
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setFullSize((prev) => !prev)}
                    className="chip hidden text-[11px] sm:inline-flex"
                  >
                    {fullSize ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" /> Compact
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" /> Full size
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelectedProject(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-gur)] hover:border-[var(--color-caramel)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white">
                  <ProjectVisual theme={selectedProject.visualTheme} compact={!fullSize} />

                  <div className="border-t border-[var(--color-line)] bg-[var(--color-tint-cream)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-head text-sm font-bold text-[var(--color-gur)]">
                          {activeSlide.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                          {activeSlide.caption}
                        </p>
                      </div>
                      <span className="font-mono-label text-xs font-bold text-[var(--color-caramel)]">
                        {slideIdx + 1} / {selectedProject.slides.length}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {activeSlide.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[var(--color-line)] bg-white px-3 py-2"
                        >
                          <div className="font-mono-label text-[10px] uppercase text-[var(--color-muted)]">
                            {m.label}
                          </div>
                          <div className="mt-0.5 truncate font-mono-label text-xs font-bold text-[var(--color-gur)]">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedProject.slides.length > 1 && (
                      <div className="mt-3 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx(
                              (prev) =>
                                (prev - 1 + selectedProject.slides.length) %
                                selectedProject.slides.length
                            )
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-gur)] hover:border-[var(--color-caramel)]"
                          aria-label="Previous slide"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>

                        <div className="flex gap-1.5">
                          {selectedProject.slides.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`Slide ${idx + 1}`}
                              onClick={() => setSlideIdx(idx)}
                              className={`h-2 rounded-full transition-all ${
                                idx === slideIdx
                                  ? 'w-6 bg-[var(--color-gur)]'
                                  : 'w-2 bg-[var(--color-line)]'
                              }`}
                            />
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx(
                              (prev) => (prev + 1) % selectedProject.slides.length
                            )
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-gur)] hover:border-[var(--color-caramel)]"
                          aria-label="Next slide"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="card p-5">
                    <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
                      OVERVIEW
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div className="card p-5">
                    <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
                      KEY CONTRIBUTIONS
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProject.contributions.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-ink)]/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-caramel)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { label: 'Frontend', val: selectedProject.architecture.frontend },
                      { label: 'Backend', val: selectedProject.architecture.backend },
                      { label: 'Data Layer', val: selectedProject.architecture.dataLayer },
                      { label: 'Impact', val: selectedProject.architecture.impact },
                    ].map((block) => (
                      <div key={block.label} className="card p-4">
                        <div className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-[var(--color-caramel)]">
                          {block.label}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink)]">
                          {block.val}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="chip font-mono-label text-xs font-semibold text-[var(--color-gur)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
