import React from 'react';
import {
  ArrowUpRight,
  Check,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { TERMINAL_COMMANDS, WORKFLOW_PRINCIPLES } from '../data/resume';

export const PillarsAndWorkflowSection: React.FC = () => {
  const workflowIcons = [Layers, Database, ShieldCheck];

  return (
    <>
      {/* Architectural Pillars */}
      <section id="competencies" className="wrap py-12 sm:py-16">
        <div className="mb-10 text-center">
          <span className="chip font-mono-label text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-gur)]">
            ARCHITECTURAL PILLARS
          </span>
          <h2 className="mt-3 font-head text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            Three Pillars
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--color-muted)]">
            How I design enterprise .NET backends, high-throughput SQL engines, and real-time Angular portals.
          </p>
        </div>

        {/* Asymmetric Bento Grid: Left Roasted-Brown Feature Card + Right 2 White Cards */}
        <div className="grid gap-5 lg:grid-cols-2">
          {/* 01 // Roasted-Brown Feature Card */}
          <div className="flex flex-col justify-between rounded-[1.5rem] bg-[var(--color-gur)] p-6 text-[var(--color-cream)] shadow-xl sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-caramel)] text-[var(--color-gur)]">
                  <Server className="h-5 w-5" />
                </div>
                <span className="font-mono-label text-xs tracking-widest text-[#f2c46d]">
                  01 //
                </span>
              </div>

              <h3 className="mt-5 font-head text-2xl font-bold text-[var(--color-cream)]">
                Enterprise .NET &amp; Clean Architecture
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-cream)]/85">
                Structuring ASP.NET Core (.NET 7/9/10) Web APIs with Clean Architecture, CQRS/MediatR pipelines, Repository Pattern, and ASP.NET Identity + JWT security so mission-critical FinTech and ERP platforms scale reliably.
              </p>

              {/* Embedded Warm-Espresso Code Block */}
              <div className="mt-6 overflow-hidden rounded-xl border border-[var(--color-cream)]/20 bg-[#2b1206]">
                <div className="flex items-center justify-between border-b border-[var(--color-cream)]/15 px-3.5 py-2">
                  <span className="font-mono-label text-[11px] text-[var(--color-cream)]/75">
                    &gt;_ cqrs_pipeline.config.cs
                  </span>
                  <span className="font-mono-label text-[10px] font-bold text-[#f2c46d]">
                    .NET 10
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono-label text-xs leading-relaxed text-[var(--color-cream)]">
                  <code>
                    <span className="mr-3 select-none text-[var(--color-cream)]/35">01</span>
                    <span className="text-[#f2c46d]">services</span>.
                    <span className="text-[#c9822b]">AddMediatR</span>(cfg =&gt; cfg.RegisterHandlers());
                    {'\n'}
                    <span className="mr-3 select-none text-[var(--color-cream)]/35">02</span>
                    <span className="text-[#f2c46d]">services</span>.
                    <span className="text-[#c9822b]">AddHybridOrm</span>(efCore + dapper);
                    {'\n'}
                    <span className="mr-3 select-none text-[var(--color-cream)]/35">03</span>
                    <span className="text-[#f2c46d]">app</span>.
                    <span className="text-[#c9822b]">UseJwtRbacAndSignalR</span>();
                  </code>
                </pre>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--color-cream)]/20 pt-4 font-mono-label text-xs">
              <span className="inline-flex items-center gap-1 text-[var(--color-cream)]">
                Core Differentiator
                <ArrowUpRight className="h-3.5 w-3.5 text-[#f2c46d]" />
              </span>
              <span className="font-bold text-[#f2c46d]">[ACTIVE]</span>
            </div>
          </div>

          {/* Right Stack: 02 // & 03 // */}
          <div className="flex flex-col gap-5">
            <div className="card flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-tint-sand)] text-[var(--color-gur)]">
                    <Database className="h-5 w-5" />
                  </div>
                  <span className="font-mono-label text-xs font-bold tracking-widest text-[var(--color-caramel)]">
                    02 //
                  </span>
                </div>
                <h3 className="mt-4 font-head text-xl font-bold text-[var(--color-ink)]">
                  High-Throughput SQL &amp; Batch Optimization
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  Query execution plan tuning, composite indexing, stored procedures, triggers, and automated DB schedulers across SQL Server and MySQL—proven by reducing Beacon ERP attendance batch processing from 2 hours to 2 minutes.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-3.5 font-mono-label text-xs">
                <span className="text-[var(--color-muted)]">MODULE_02</span>
                <span className="font-bold text-[var(--color-leaf)]">[ACTIVE]</span>
              </div>
            </div>

            <div className="card flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-tint-sage)] text-[var(--color-gur)]">
                    <Zap className="h-5 w-5" />
                  </div>
                  <span className="font-mono-label text-xs font-bold tracking-widest text-[var(--color-caramel)]">
                    03 //
                  </span>
                </div>
                <h3 className="mt-4 font-head text-xl font-bold text-[var(--color-ink)]">
                  Full-Stack Angular &amp; Real-Time Portals
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  Building enterprise Angular (v14–19) SPAs featuring JSON-driven dynamic forms, AG Grid server-side pagination, SignalR bidirectional alerts, Leaflet GIS hotspot maps, and Chart.js financial analytics.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-3.5 font-mono-label text-xs">
                <span className="text-[var(--color-muted)]">MODULE_03</span>
                <span className="font-bold text-[var(--color-leaf)]">[ACTIVE]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="wrap py-12 sm:py-16">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-caramel)]">
            WORKFLOW
          </span>
          <h2 className="mt-1 font-head text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            Production-minded engineering
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)] sm:text-base">
            A repeatable delivery pipeline from relational schema design to zero-downtime deployment.
          </p>
        </div>

        <div className="space-y-4">
          {WORKFLOW_PRINCIPLES.map((item, idx) => {
            const Icon = workflowIcons[idx] ?? Layers;
            return (
              <div
                key={item.title}
                className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-tint-cream)] border border-[var(--color-line)] text-[var(--color-gur)]">
                  <Icon className="h-5 w-5 text-[var(--color-caramel)]" />
                </div>
                <div>
                  <h3 className="font-head text-base font-bold text-[var(--color-ink)] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-dashed border-[var(--color-caramel)]/60 bg-white/80 px-4 py-3 text-center font-mono-label text-xs font-semibold text-[var(--color-gur)]">
            Schema → CQRS API → Angular UI — engineered for enterprise scale
          </div>

          <div className="overflow-hidden rounded-[1.5rem] bg-[var(--color-gur)] text-[var(--color-cream)] shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--color-cream)]/15 bg-[#2b1206] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#b5412a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c9822b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3f6b2e]" />
                <span className="ml-2 font-mono-label text-xs text-[var(--color-cream)]/80">
                  omar@skytech — bash
                </span>
              </div>
              <Terminal className="h-3.5 w-3.5 text-[#f2c46d]" />
            </div>

            <div className="space-y-3.5 p-5 font-mono-label text-xs sm:text-[13px]">
              {TERMINAL_COMMANDS.map((entry) => (
                <div key={entry.cmd} className="space-y-1">
                  <div className="flex items-start gap-2 text-[var(--color-cream)]">
                    <span className="select-none text-[#f2c46d]">$</span>
                    <span className="break-all">{entry.cmd}</span>
                  </div>
                  <div className="flex items-center gap-2 pl-4 text-[#f2c46d]">
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>{entry.output}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
