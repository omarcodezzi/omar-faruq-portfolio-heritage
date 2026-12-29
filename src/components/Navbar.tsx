import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resume';

const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'architecture', label: 'Projects' },
  { id: 'competencies', label: 'Pillars' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [activeId, setActiveId] = useState<string>('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = ['top', ...NAV_LINKS.map((l) => l.id)];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'top';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--color-line)]/70 bg-[var(--color-cream)]/95 backdrop-blur-md">
      <div className="wrap py-2.5">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo + Wordmark */}
          <a href="#top" className="group flex shrink-0 items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-gur)] shadow-sm transition-transform group-hover:scale-105 sm:h-[54px] sm:w-[54px]">
              <span className="font-head text-sm font-bold tracking-tight text-[#f2c46d] sm:text-base">
                OF
              </span>
            </div>
            <div>
              <div className="font-head text-base font-bold leading-tight text-[var(--color-gur)] sm:text-lg">
                {PROFILE.name}
              </div>
              <div className="hidden text-[11px] font-medium text-[var(--color-muted)] sm:block">
                .NET &amp; Angular Engineer
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-[var(--color-caramel)] text-[var(--color-clay)]'
                      : 'border-transparent text-[var(--color-ink)]/85 hover:text-[var(--color-clay)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="chip hidden sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--color-caramel)]" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gur)] px-4 py-2 text-xs font-semibold text-[var(--color-cream)] shadow-sm transition-colors hover:bg-[var(--color-gur-2)] sm:text-sm"
            >
              <span>Hire Me</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-caramel)] text-[var(--color-gur)]">
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-gur)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-3 rounded-2xl border border-[var(--color-line)] bg-white p-2 shadow-lg lg:hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--color-cream)] text-[var(--color-clay)]'
                      : 'text-[var(--color-ink)] hover:bg-[var(--color-cream)]/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[var(--color-caramel)]" />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[var(--color-gur)] hover:bg-[var(--color-cream)]/60"
            >
              <FileText className="h-4 w-4 text-[var(--color-caramel)]" />
              View / Download Resume
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
