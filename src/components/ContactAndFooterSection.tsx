import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/resume';

interface ContactAndFooterSectionProps {
  onOpenResume: () => void;
}

const ENGAGEMENT_OPTIONS = [
  {
    id: 'Full-time role',
    label: 'Full-time role',
    badgeBg: '#f3dfbc',
    Icon: Briefcase,
  },
  {
    id: 'Contract / Freelance',
    label: 'Contract / Freelance',
    badgeBg: '#fbefd9',
    Icon: Code2,
  },
  {
    id: 'Enterprise Consulting',
    label: 'Enterprise Consulting',
    badgeBg: '#dde5c8',
    Icon: Users,
  },
  {
    id: 'Technical Collaboration',
    label: 'Technical Collaboration',
    badgeBg: '#3f6b2e',
    iconWhite: true,
    Icon: Sparkles,
  },
];

const QUICK_FAQS = [
  {
    q: 'What is Omar’s core stack?',
    a: '6+ years building enterprise systems in C#, ASP.NET Core (.NET 7/9/10), CQRS & MediatR, Angular (v14–19), EF Core, Dapper, SQL Server, and MySQL.',
  },
  {
    q: 'Notable performance & scale wins?',
    a: 'Reduced Beacon ERP attendance batch processing from 2 hours to 2 minutes (60× speedup), engineered Easy Payment System gateway APIs, and delivered Jonosheba & PBGRP.',
  },
  {
    q: 'Is Omar open to remote or full-time roles?',
    a: 'Yes! Based in Dhaka, Bangladesh and open to remote international roles, enterprise architecture consulting, and full-time engineering leadership.',
  },
  {
    q: 'How can I download the full CV?',
    a: 'Click Download Resume (PDF) anytime or email faruqueumar512@gmail.com / WhatsApp +880 1821-521015.',
  },
];

export const ContactAndFooterSection: React.FC<ContactAndFooterSectionProps> = ({
  onOpenResume,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [opportunityType, setOpportunityType] = useState('Full-time role');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState('');
  const [locationTz, setLocationTz] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [faqIdx, setFaqIdx] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `[${opportunityType}] Portfolio Enquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Opportunity Type: ${opportunityType}`,
        company.trim() ? `Company: ${company.trim()}` : null,
        locationTz.trim() ? `Location / Time zone: ${locationTz.trim()}` : null,
        phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
        '',
        'Message:',
        message.trim(),
      ]
        .filter(Boolean)
        .join('\n')
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Contact Section (#contact) — Mirroring /checkout 2-Column Layout */}
      <section id="contact" className="wrap py-12 sm:py-16">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
            HIRE ME
          </span>
          <h2 className="mt-1 font-head text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)] sm:text-base">
            Looking for a senior .NET &amp; Angular engineer for enterprise architecture, payment gateways, or ERP modernization? Send an enquiry below.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]"
        >
          {/* Left Column: Enquiry Form Cards */}
          <div className="space-y-6">
            {/* Your Details Card */}
            <div className="card space-y-4 p-6">
              <h3 className="font-head text-2xl font-bold text-[var(--color-ink)]">
                Your details
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hc-name"
                    className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--color-gur)]"
                  >
                    Name
                  </label>
                  <input
                    id="hc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="field"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hc-email"
                    className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--color-gur)]"
                  >
                    Email
                  </label>
                  <input
                    id="hc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hc-company"
                    className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--color-gur)]"
                  >
                    Company or organisation{' '}
                    <span className="font-normal text-[var(--color-muted)]">(optional)</span>
                  </label>
                  <input
                    id="hc-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="field"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hc-location"
                    className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--color-gur)]"
                  >
                    Location or time zone{' '}
                    <span className="font-normal text-[var(--color-muted)]">(optional)</span>
                  </label>
                  <input
                    id="hc-location"
                    type="text"
                    value={locationTz}
                    onChange={(e) => setLocationTz(e.target.value)}
                    placeholder="Dhaka, BST / Remote"
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hc-phone"
                  className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--color-gur)]"
                >
                  Phone or WhatsApp{' '}
                  <span className="font-normal text-[var(--color-muted)]">(optional)</span>
                </label>
                <input
                  id="hc-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1821-521015"
                  className="field tabular-nums-label"
                />
              </div>
            </div>

            {/* Engagement Type 2x2 Radio Cards + Message */}
            <div className="card space-y-4 p-6">
              <h3 className="font-head text-2xl font-bold text-[var(--color-ink)]">
                Opportunity type
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ENGAGEMENT_OPTIONS.map((opt) => {
                  const selected = opportunityType === opt.id;
                  const Icon = opt.Icon;
                  return (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] bg-white px-4 py-3.5 font-semibold transition-all ${
                        selected
                          ? 'border-[var(--color-caramel)] ring-2 ring-[var(--color-caramel)]/30'
                          : 'border-[var(--color-line)] hover:border-[var(--color-caramel)]/70'
                      }`}
                    >
                      <input
                        type="radio"
                        name="opportunityType"
                        value={opt.id}
                        checked={selected}
                        onChange={() => setOpportunityType(opt.id)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          opt.iconWhite
                            ? 'text-white'
                            : 'border border-[var(--color-line)] text-[var(--color-gur)]'
                        }`}
                        style={{ backgroundColor: opt.badgeBg }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm text-[var(--color-ink)]">{opt.label}</span>
                    </label>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor="hc-message"
                  className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--color-gur)]"
                >
                  What are you working on?
                </label>
                <textarea
                  id="hc-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="The role or project, what you need from me, and anything I should know."
                  className="field min-h-28"
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-xl border border-[var(--color-leaf)]/30 bg-[#eef5ea] px-4 py-3 text-xs font-medium text-[var(--color-leaf)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Email draft prepared for <strong>{PROFILE.email}</strong>. You can also message directly on WhatsApp ({PROFILE.whatsappDisplay}).
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Roasted-Brown Direct Connect Summary */}
          <aside className="rounded-[1.5rem] bg-[var(--color-gur)] p-6 text-[var(--color-cream)] shadow-xl lg:sticky lg:top-24">
            <h3 className="font-head text-2xl font-bold text-[var(--color-cream)]">
              Direct connect
            </h3>
            <p className="mt-1 text-xs text-[var(--color-cream)]/75">
              {PROFILE.contactStatus}
            </p>

            <hr className="my-5 border-[var(--color-cream)]/20" />

            <div className="space-y-3.5 text-sm">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--color-cream)]/15 bg-[#2b1206]/60 p-3">
                <a href={`mailto:${PROFILE.email}`} className="min-w-0 flex-1">
                  <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#f2c46d]">
                    Email
                  </div>
                  <div className="truncate text-xs font-semibold text-[var(--color-cream)]">
                    {PROFILE.email}
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--color-cream)]/15 px-2.5 py-1 text-[11px] font-semibold text-[var(--color-cream)] hover:bg-[var(--color-caramel)] hover:text-[var(--color-gur)]"
                >
                  <Copy className="h-3 w-3" />
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--color-cream)]/15 bg-[#2b1206]/60 p-3 transition-colors hover:border-[var(--color-caramel)]"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#f2c46d]" />
                <div className="min-w-0">
                  <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#f2c46d]">
                    WhatsApp / Phone
                  </div>
                  <div className="tabular-nums-label truncate text-xs font-semibold text-[var(--color-cream)]">
                    {PROFILE.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--color-cream)]/15 bg-[#2b1206]/60 p-3 transition-colors hover:border-[var(--color-caramel)]"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-[#f2c46d]" />
                <div className="min-w-0">
                  <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#f2c46d]">
                    LinkedIn
                  </div>
                  <div className="truncate text-xs font-semibold text-[var(--color-cream)]">
                    {PROFILE.linkedinHandle}
                  </div>
                </div>
              </a>
            </div>

            <hr className="my-5 border-[var(--color-cream)]/20" />

            <button
              type="submit"
              className="btn btn-caramel w-full py-3.5 text-base font-bold"
            >
              <Send className="h-4 w-4" />
              <span>Send enquiry</span>
            </button>

            <a
              href={`${import.meta.env.BASE_URL}Omar_Faruq_Resume.pdf`}
              download="Omar_Faruq_Resume.pdf"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-cream)]/25 py-2.5 text-xs font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-cream)]/10"
            >
              <Download className="h-3.5 w-3.5 text-[#f2c46d]" />
              Download Resume (PDF)
            </a>
          </aside>
        </form>
      </section>

      {/* Curved SVG Wave Footer */}
      <footer className="no-print mt-16">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
          aria-hidden="true"
        >
          <path
            d="M0,45 C360,95 1080,-5 1440,50 L1440,90 L0,90 Z"
            fill="#4a2210"
          />
        </svg>

        <div className="bg-gur-footer pb-8 pt-10 text-[var(--color-cream)]">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-10 border-b border-[var(--color-cream)]/15 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-white/80 bg-[#2b1206] shadow-md">
                    <span className="font-head text-xl font-bold text-[#f2c46d]">OF</span>
                  </div>
                  <div>
                    <h3 className="font-head text-2xl font-bold text-[var(--color-cream)]">
                      {PROFILE.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold tracking-widest text-[#f2c46d]">
                      {PROFILE.signatureRole.toUpperCase()}
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-cream)]/80">
                  Full-stack .NET and Angular engineer crafting secure payment gateways, high-throughput SQL engines, and scalable enterprise ERPs.
                </p>

                <div className="mt-5 flex items-center gap-2.5">
                  {[
                    { Icon: Linkedin, href: PROFILE.linkedinUrl, label: 'LinkedIn' },
                    { Icon: MessageSquare, href: PROFILE.whatsappUrl, label: 'WhatsApp' },
                    { Icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
                    { Icon: Phone, href: `tel:${PROFILE.phone}`, label: 'Call' },
                  ].map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-cream)]/10 text-[var(--color-cream)] transition-colors hover:bg-[var(--color-caramel)] hover:text-[var(--color-gur)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-head text-base font-bold text-[#f2c46d]">
                  Quick Links
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-cream)]/85">
                  <li>
                    <a href="#experience" className="hover:text-[#f2c46d]">
                      Experience
                    </a>
                  </li>
                  <li>
                    <a href="#expertise" className="hover:text-[#f2c46d]">
                      Expertise
                    </a>
                  </li>
                  <li>
                    <a href="#architecture" className="hover:text-[#f2c46d]">
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#competencies" className="hover:text-[#f2c46d]">
                      Architectural Pillars
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="hover:text-[#f2c46d]"
                    >
                      View Resume (CV)
                    </button>
                  </li>
                </ul>
              </div>

              {/* Contact Details */}
              <div>
                <h4 className="font-head text-base font-bold text-[#f2c46d]">
                  Contact Studio
                </h4>
                <ul className="mt-4 space-y-3 text-sm text-[var(--color-cream)]/85">
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#f2c46d]" />
                    <span className="tabular-nums-label">{PROFILE.whatsappDisplay}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#f2c46d]" />
                    <span>{PROFILE.email}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f2c46d]" />
                    <span>{PROFILE.location}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="flex flex-col justify-between gap-3 pt-6 text-xs sm:flex-row sm:items-center sm:pr-32">
              <p className="text-[var(--color-cream)]/70">
                © 2026 {PROFILE.name}. All rights reserved.
              </p>
              <p className="font-medium text-[var(--color-cream)]/85">
                C# · ASP.NET Core · Angular 19 · SQL Server
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Concierge Pill (Ask Omar) */}
      <div className="no-print fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5">
        {conciergeOpen && (
          <div className="mb-3 w-[320px] overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white shadow-2xl sm:w-[350px]">
            <div className="bg-gur-grad flex items-center justify-between px-4 py-3.5 text-[var(--color-cream)]">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#f2c46d]" />
                <div>
                  <h4 className="font-head text-sm font-bold leading-tight">
                    Ask {PROFILE.name}
                  </h4>
                  <p className="text-[11px] text-[#f2c46d]">
                    Quick Engineering Brief
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close quick brief"
                onClick={() => setConciergeOpen(false)}
                className="rounded-full p-1 text-[var(--color-cream)]/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 p-4">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_FAQS.map((item, idx) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setFaqIdx(idx)}
                    className={`rounded-full border px-2.5 py-1 text-left text-[11px] font-medium transition-colors ${
                      faqIdx === idx
                        ? 'border-[var(--color-caramel)] bg-[var(--color-cream)] text-[var(--color-gur)]'
                        : 'border-[var(--color-line)] bg-white text-[var(--color-muted)] hover:border-[var(--color-caramel)]'
                    }`}
                  >
                    {item.q}
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)]/60 p-3 text-xs leading-relaxed text-[var(--color-ink)]">
                <p className="font-semibold text-[var(--color-gur)]">
                  {QUICK_FAQS[faqIdx].q}
                </p>
                <p className="mt-1 text-[var(--color-muted)]">
                  {QUICK_FAQS[faqIdx].a}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-gur)] px-3 py-2 text-xs font-semibold text-[var(--color-cream)] hover:bg-[var(--color-gur-2)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Omar
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-caramel px-3 py-2 text-xs font-bold"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setConciergeOpen((prev) => !prev)}
          className="bg-gur-grad inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--color-cream)] shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4 w-4 text-[#f2c46d]" />
          <span>Ask Us</span>
        </button>
      </div>
    </>
  );
};
