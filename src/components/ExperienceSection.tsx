import React from 'react';
import { ExternalLink } from 'lucide-react';
import { EXPERIENCES } from '../data/resume';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="wrap py-12 sm:py-16">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
          EXPERIENCE
        </span>
        <h2 className="mt-1 font-head text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
          Architectural timeline
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)] sm:text-base">
          Six-plus years across FinTech payment gateways, civic portals, garments manufacturing ERPs, and NBR VAT platforms.
        </p>
      </div>

      <div className="relative pl-7 sm:pl-10">
        {/* Vertical Track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-[var(--color-line)] sm:left-[11px]"
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative">
              {/* Node */}
              <div
                aria-hidden="true"
                className={`absolute -left-7 top-6 flex h-4 w-4 items-center justify-center rounded-full sm:-left-10 sm:h-6 sm:w-6 ${
                  exp.isCurrent
                    ? 'bg-[var(--color-gur)] ring-4 ring-[var(--color-caramel)]/25'
                    : 'border-2 border-[var(--color-caramel)] bg-[var(--color-cream)]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    exp.isCurrent ? 'bg-[#f2c46d]' : 'bg-[var(--color-caramel)]'
                  }`}
                />
              </div>

              <div className="card p-6 transition-shadow hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-label text-xs font-semibold text-[var(--color-caramel)]">
                        {exp.period}
                      </span>
                      {exp.isCurrent && (
                        <span className="rounded-full bg-[var(--color-leaf)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-head text-xl font-bold text-[var(--color-ink)]">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--color-muted)]">
                      {exp.company} · {exp.location}
                    </p>
                  </div>

                  {exp.website && (
                    <a
                      href={`https://${exp.website.replace(/^https?:\/\//, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="chip text-xs font-semibold text-[var(--color-gur)]"
                    >
                      {exp.website}
                      <ExternalLink className="h-3 w-3 text-[var(--color-caramel)]" />
                    </a>
                  )}
                </div>

                <ul className="mt-4 space-y-2 border-t border-[var(--color-line)]/70 pt-4">
                  {exp.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-ink)]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-caramel)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--color-line)] bg-[var(--color-tint-cream)] px-3 py-0.5 font-mono-label text-[11px] font-medium text-[var(--color-gur)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
