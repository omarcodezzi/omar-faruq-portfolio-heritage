import React, { useState } from 'react';
import { ORBIT_TECHS, SKILL_CATEGORIES } from '../data/resume';

export const ExpertiseSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const activeTech = ORBIT_TECHS[selectedIdx];
  const groupTints = ['#f3dfbc', '#fbefd9', '#dde5c8', '#f1d3c6'];

  return (
    <section id="expertise" className="wrap py-12 sm:py-16">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
          EXPERTISE
        </span>
        <h2 className="mt-1 font-head text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
          Built with tools I actually ship in
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)] sm:text-base">
          Select any technology chip below to inspect production stack coverage across .NET, Angular, and SQL Server.
        </p>
      </div>

      {/* Interactive Stack Showcase Card */}
      <div className="card mb-10 p-6">
        <div className="flex flex-wrap gap-2">
          {ORBIT_TECHS.map((tech, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={tech.name}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[var(--color-gur)] bg-[var(--color-gur)] text-[var(--color-cream)] shadow-sm'
                    : 'border-[var(--color-line)] bg-[var(--color-cream)]/60 text-[var(--color-ink)] hover:border-[var(--color-caramel)]'
                }`}
              >
                {tech.name}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-line)] bg-[var(--color-tint-cream)] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-line)] bg-white font-mono-label text-xs font-bold text-[var(--color-gur)]"
            >
              {activeTech.short}
            </span>
            <div>
              <p className="font-head text-base font-bold text-[var(--color-gur)]">
                {activeTech.name}
              </p>
              <p className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--color-caramel)]">
                {activeTech.category}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[var(--color-gur)] px-3 py-1 font-mono-label text-[11px] font-semibold text-[#f2c46d]">
            PRODUCTION VERIFIED
          </span>
        </div>
      </div>

      {/* Categorized Skill Grids (01 - 04) */}
      <div className="space-y-8">
        {SKILL_CATEGORIES.map((group, gIdx) => (
          <div key={group.number}>
            <div className="mb-3.5 flex items-center gap-3">
              <span className="font-mono-label text-xs font-bold text-[var(--color-caramel)]">
                {group.number}
              </span>
              <h3 className="font-mono-label text-xs font-bold tracking-[0.14em] text-[var(--color-gur)]">
                {group.title}
              </h3>
              <div className="h-px flex-1 bg-[var(--color-line)]" />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className="card flex items-center gap-3 px-3.5 py-3 transition-shadow hover:shadow-sm"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-line)] font-mono-label text-[11px] font-bold text-[var(--color-gur)]"
                    style={{ backgroundColor: groupTints[gIdx % groupTints.length] }}
                  >
                    {skill.short}
                  </span>
                  <span className="truncate text-xs font-semibold text-[var(--color-ink)] sm:text-sm">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
