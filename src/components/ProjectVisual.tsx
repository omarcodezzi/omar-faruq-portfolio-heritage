import React from 'react';
import { ProjectItem } from '../data/resume';

interface ProjectVisualProps {
  theme: ProjectItem['visualTheme'];
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ theme, compact = true }) => {
  const labels: Record<
    ProjectItem['visualTheme'],
    { tag: string; headline: string; nodes: string[]; bg: string }
  > = {
    pbgrp: {
      tag: 'WORKFLOW ENGINE // SIGNALR',
      headline: 'Grant Call → JSON Form → Committee Matrix → Disbursement',
      nodes: ['JSON Schema', 'AG Grid SSR', 'SignalR OTP', 'Approval Tree'],
      bg: '#f3dfbc',
    },
    jonosheba: {
      tag: '6-TIER GOVERNANCE // LEAFLET GIS',
      headline: 'Division → District → Upazila → Union → Ward → Village',
      nodes: ['CQRS / MediatR', 'Leaflet Hotspots', 'RBAC Menu', 'SLA Timeline'],
      bg: '#fbefd9',
    },
    eps: {
      tag: 'PAYMENT GATEWAY // ASYNC .NET',
      headline: 'Merchant Checkout → JWT Guard → Bank / MFS Settlement',
      nodes: ['Rate Limiter', 'Conn Pool', 'Bank APIs', 'Reconciliation'],
      bg: '#dde5c8',
    },
    skycrm: {
      tag: 'MULTI-TENANT AD BI // CHART.JS',
      headline: 'Google Ads Sync → Quick Stats → Revenue & Commissions',
      nodes: ['Chart.js', 'Ag-Grid SSR', 'LINQ / Dapper', 'Tenant RBAC'],
      bg: '#f1d3c6',
    },
    beacon: {
      tag: 'BATCH OPTIMIZER // MYSQL',
      headline: 'Attendance Batch Pipeline: 120m ─────────▶ 2m (60×)',
      nodes: ['SQL Indexing', 'DB Scheduler', 'Procurement', 'Issue Tickets'],
      bg: '#f3dfbc',
    },
    tourist: {
      tag: 'PUBLIC SAFETY // WEB + MOBILE',
      headline: 'Tourist SOS → Emergency Zone Map → Command Portal',
      nodes: ['Support Desks', 'Geo Tracking', 'Station APIs', 'Mobile Sync'],
      bg: '#fbefd9',
    },
    ossl: {
      tag: 'SALES FORCE // POS + HRMS',
      headline: 'Dealer Mobile API → POS Invoice Hold → Supply Chain',
      nodes: ['POS Billing', 'Dealer Sync', 'Inventory', 'Geo HRMS'],
      bg: '#dde5c8',
    },
    garments: {
      tag: 'APPAREL ERP // 6 DEPARTMENTS',
      headline: 'BOQ Costing → Line Allocation → Biometric Payroll → LC',
      nodes: ['Multi-Currency', 'BOQ Wastage', 'Floor Lines', 'Syncfusion BI'],
      bg: '#f1d3c6',
    },
    vat: {
      tag: 'NBR ENLISTED // MUSHAK 6.3',
      headline: 'Order → Automated Tax Engine → Mushak 6.3 → Audit Log',
      nodes: ['NBR Rules', 'SQL Triggers', 'Crystal Reports', 'Ledgers'],
      bg: '#f3dfbc',
    },
    bizcrazee: {
      tag: 'B2C MARKETPLACE // BDT (৳)',
      headline: 'Catalog Search → Wishlist / Cart → bKash / Nagad / COD',
      nodes: ['Seller Portal', 'QR Scanner', 'Cart Drawer', 'MFS Pay'],
      bg: '#fbefd9',
    },
    azra: {
      tag: 'AZRA GROUP // ISO ACCREDITATION',
      headline: 'Gap Analysis → Docs → Audit → Lab Supply Delivery',
      nodes: ['ISO Stepper', 'Lab Filter', 'Azra Brand', 'B2B Quote'],
      bg: '#dde5c8',
    },
    bondhu: {
      tag: 'UTTARA DHAKA // 24/7 CAR RENTAL',
      headline: 'Trip Mode (1-Way / Round / Airport) → Fleet → WhatsApp',
      nodes: ['BN / EN UI', 'Car & Airport', 'Hiace Fleet', 'Live Quote'],
      bg: '#f1d3c6',
    },
    madrasa: {
      tag: 'ANGULAR 22 + .NET 8 // MMS SQL',
      headline: 'Bilingual Portal → JWT RBAC (9 Roles) → SQL Server MMS',
      nodes: ['Admissions', 'Fees & Hifz', 'QR Verify', 'Docker + SSL'],
      bg: '#f3dfbc',
    },
    bdgarments: {
      tag: 'BDGARMENTSDHAKA.COM // APPS SCRIPT',
      headline: 'Retail / Wholesale Mode → Size 28–36 → Google Sheets COD',
      nodes: ['Own Factory', 'Admin CRUD', 'Drive Images', 'COD Tiers'],
      bg: '#fbefd9',
    },
    qavyvren: {
      tag: 'QAVYVREN // NETLIFY FUNCTIONS + DB',
      headline: 'Shop (EN/বাংলা) → Cart Drawer → /checkout (bKash / COD)',
      nodes: ['React 19', 'Netlify DB', 'Track Order', 'Concierge'],
      bg: '#f1d3c6',
    },
    designpaints: {
      tag: 'DESIGN PAINTS BD // ANGULAR 22 SSG',
      headline: 'Color Swatches (/en & /bn) → Before/After → Quote Builder',
      nodes: ['Angular 22', 'SSG + SEO', 'Hex Catalog', 'Quote Brief'],
      bg: '#dde5c8',
    },
  };

  const cfg = labels[theme];

  return (
    <div
      className={`relative w-full overflow-hidden ${
        compact ? 'aspect-video' : 'min-h-[240px] sm:min-h-[280px]'
      }`}
      style={{ backgroundColor: cfg.bg }}
    >
      {/* Subtle warm grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, #c9822b33 1px, transparent 1px), linear-gradient(to bottom, #c9822b33 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div
        className={`relative z-10 flex h-full flex-col justify-between p-4 sm:p-5 ${
          compact ? 'pt-11 sm:pt-11' : ''
        }`}
      >
        <div className="my-auto py-1">
          <div className="rounded-xl border border-[var(--color-line)] bg-white/92 px-3.5 py-2.5 shadow-sm">
            <div className="mb-1.5 flex items-center justify-between gap-2 font-mono-label text-[10px]">
              <span className="truncate font-semibold text-[var(--color-caramel)]">
                {cfg.tag}
              </span>
              <span className="shrink-0 font-bold text-[var(--color-leaf)]">● LIVE</span>
            </div>
            <p className="truncate font-mono-label text-xs font-medium text-[var(--color-gur)]">
              {cfg.headline}
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {cfg.nodes.map((node, idx) => (
              <div
                key={node}
                className="flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-white/85 px-2 py-1.5"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: idx === 0 ? '#4a2210' : '#c9822b' }}
                />
                <span className="truncate font-mono-label text-[10px] font-medium text-[var(--color-ink)]">
                  {node}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-gur)]/15 pt-2">
          <div className="flex items-end gap-1">
            {[35, 58, 42, 75, 62, 90, 82, 95].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-t-sm bg-[var(--color-gur)]/60"
                style={{ height: `${Math.round(h * 0.16)}px` }}
              />
            ))}
          </div>
          <span className="font-mono-label text-[10px] font-semibold text-[var(--color-gur)]/80">
            .NET / ANGULAR / SQL
          </span>
        </div>
      </div>
    </div>
  );
};
