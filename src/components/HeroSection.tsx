import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, FileText, MapPin } from 'lucide-react';
import { PROFILE, STATS } from '../data/resume';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PROFILE.typewriterPhrases[phraseIdx];
    const speed = deleting ? 32 : 58;

    const timeout = window.setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === current) {
          window.setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, Math.max(0, displayed.length - 1));
        setDisplayed(next);
        if (next === '') {
          setDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % PROFILE.typewriterPhrases.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [displayed, deleting, phraseIdx]);

  return (
    <section id="top" className="wrap py-10 sm:py-14">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
        {/* Left Column: Hero Editorial Card */}
        <div className="card p-6 sm:p-10">
          <div className="chip">
            <span className="h-2 w-2 rounded-full bg-[var(--color-leaf)]" />
            <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-gur)]">
              {PROFILE.statusText}
            </span>
          </div>

          <h1 className="mt-5 font-head text-4xl font-bold leading-tight text-[var(--color-ink)] sm:text-5xl">
            {PROFILE.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-base sm:text-lg">
            <span className="font-mono-label text-sm text-[var(--color-muted)]">I build</span>
            <span className="font-mono-label text-sm font-semibold text-[var(--color-caramel)] sm:text-base">
              {displayed}
              <span className="animate-caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-[var(--color-caramel)]" />
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            {PROFILE.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="btn btn-caramel px-6 py-3 text-sm font-bold"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#architecture"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gur)] px-6 py-3 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-gur-2)]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 text-[#f2c46d]" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="chip py-3 px-5 text-sm font-semibold text-[var(--color-gur)]"
            >
              <FileText className="h-4 w-4 text-[var(--color-caramel)]" />
              View Resume
            </button>
          </div>
        </div>

        {/* Right Column: Roasted-Brown Engineer Dossier Summary (matching /checkout aside card) */}
        <aside className="rounded-[1.5rem] bg-[var(--color-gur)] p-6 text-[var(--color-cream)] shadow-xl">
          <div className="flex items-center gap-3.5">
            <img
              src={`${import.meta.env.BASE_URL}portrait.jpg`}
              alt={PROFILE.name}
              className="h-16 w-16 shrink-0 rounded-full border-2 border-[#f2c46d] bg-white object-cover object-top shadow-md"
            />
            <div>
              <h2 className="font-head text-xl font-bold text-[var(--color-cream)]">
                {PROFILE.name}
              </h2>
              <p className="text-xs font-medium text-[#f2c46d]">
                {PROFILE.signatureRole}
              </p>
            </div>
          </div>

          <hr className="my-5 border-[var(--color-cream)]/20" />

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-cream)]/80">Current Role</span>
              <span className="font-semibold text-[var(--color-cream)]">SkyTech Global Ltd.</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-cream)]/80">Experience</span>
              <span className="tabular-nums-label font-bold text-[#f2c46d]">6+ Years</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-cream)]/80">Primary Stack</span>
              <span className="font-semibold text-[var(--color-cream)]">.NET 10 · Angular 19</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-cream)]/80">Location</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-cream)]">
                <MapPin className="h-3.5 w-3.5 text-[#f2c46d]" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <hr className="my-5 border-[var(--color-cream)]/20" />

          <div className="flex flex-wrap gap-1.5">
            {['C#', 'ASP.NET Core', 'Angular 19', 'CQRS', 'SQL Server', 'Dapper', 'SignalR'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--color-cream)]/20 bg-[var(--color-cream)]/10 px-2.5 py-0.5 font-mono-label text-[11px] text-[var(--color-cream)]"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <a
            href={`${import.meta.env.BASE_URL}Omar_Faruq_Resume.pdf`}
            download="Omar_Faruq_Resume.pdf"
            className="btn btn-caramel mt-6 w-full py-3.5 text-sm font-bold"
          >
            <Download className="h-4 w-4" />
            Download Resume (PDF)
          </a>
        </aside>
      </div>

      {/* 4-Card Metrics Strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat, idx) => {
          const tints = ['#f3dfbc', '#fbefd9', '#dde5c8', '#f1d3c6'];
          return (
            <div
              key={stat.label}
              className="card flex items-center gap-3.5 p-4 sm:p-5"
            >
              <div
                className="tabular-nums-label flex h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--color-line)] px-2 font-head text-lg font-bold text-[var(--color-gur)]"
                style={{ backgroundColor: tints[idx % tints.length] }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-semibold leading-snug text-[var(--color-ink)] sm:text-sm">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
