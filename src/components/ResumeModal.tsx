import React, { useState } from 'react';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import {
  EDUCATION_AND_CREDENTIALS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
} from '../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const PDF_URL = `${import.meta.env.BASE_URL}Omar_Faruq_Resume.pdf`;

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'interactive'>('pdf');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Omar Faruq Curriculum Vitae"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1a10]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-cream)] shadow-2xl"
      >
        <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-line)] bg-[var(--color-cream)]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div>
            <span className="font-mono-label text-[11px] font-bold uppercase tracking-widest text-[var(--color-caramel)]">
              CURRICULUM VITAE // EUROPASS PDF
            </span>
            <h3 className="font-head text-lg font-bold text-[var(--color-gur)]">
              {PROFILE.name}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-[var(--color-line)] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-label text-[11px] font-semibold transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-[var(--color-gur)] text-[var(--color-cream)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-gur)]'
                }`}
              >
                <FileText className="h-3 w-3" />
                PDF View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-label text-[11px] font-semibold transition-colors ${
                  viewMode === 'interactive'
                    ? 'bg-[var(--color-gur)] text-[var(--color-cream)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-gur)]'
                }`}
              >
                Summary
              </button>
            </div>

            <a
              href={PDF_URL}
              download="Omar_Faruq_Resume.pdf"
              className="btn btn-caramel px-3.5 py-1.5 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>

            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="chip text-xs font-semibold text-[var(--color-gur)]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--color-caramel)]" />
              Open PDF
            </a>

            {viewMode === 'interactive' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="chip text-xs font-semibold text-[var(--color-gur)]"
              >
                <Printer className="h-3.5 w-3.5 text-[var(--color-caramel)]" />
                Print
              </button>
            )}

            <button
              type="button"
              aria-label="Close resume preview"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-gur)] hover:border-[var(--color-caramel)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {viewMode === 'pdf' ? (
          <div className="p-4 sm:p-5">
            <iframe
              src={PDF_URL}
              title="Omar Faruq Resume PDF"
              className="h-[74vh] w-full rounded-2xl border border-[var(--color-line)] bg-white"
            />
          </div>
        ) : (
          <div className="space-y-6 p-6 text-sm text-[var(--color-ink)] sm:p-8">
            <div className="card p-6">
              <h2 className="font-head text-2xl font-bold text-[var(--color-gur)]">
                {PROFILE.name}
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-[var(--color-caramel)]">
                {PROFILE.title}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--color-muted)]">
                <span>Nationality: Bangladeshi</span>
                <span>DOB: 15/03/1994</span>
                <span>Email: {PROFILE.email}</span>
                <span>Phone / WhatsApp: {PROFILE.phone}</span>
                <span>Home: {PROFILE.homeAddress}</span>
              </div>
            </div>

            <div className="card p-6">
              <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
                About Me
              </h4>
              <p className="mt-2 leading-relaxed text-[var(--color-ink)]/85">{PROFILE.bio}</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
                Work Experience
              </h4>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="card p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-head font-bold text-[var(--color-gur)]">
                      {exp.role} — {exp.company} ({exp.location})
                    </div>
                    <span className="font-mono-label text-xs font-semibold text-[var(--color-caramel)]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--color-muted)]">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
                Projects ({PROJECTS.length})
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="card p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-head text-xs font-bold text-[var(--color-gur)]">
                        {proj.title}
                      </span>
                      <span className="font-mono-label text-[10px] font-semibold text-[var(--color-caramel)]">
                        {proj.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--color-muted)]">{proj.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
                Education, Certifications &amp; Languages
              </h4>
              {EDUCATION_AND_CREDENTIALS.map((edu) => (
                <div key={edu.title} className="card p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--color-gur)]">
                      {edu.title} · {edu.institution}
                    </span>
                    <span className="font-mono-label text-[11px] font-semibold text-[var(--color-caramel)]">
                      {edu.period}
                    </span>
                  </div>
                  {edu.grade && (
                    <p className="mt-1 text-xs text-[var(--color-muted)]">{edu.grade}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
