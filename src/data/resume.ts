export interface ExperienceItem {
  id: string;
  period: string;
  isCurrent: boolean;
  role: string;
  company: string;
  location: string;
  website?: string;
  email?: string;
  department?: string;
  highlights: string[];
  technologies: string[];
}

export interface OrbitTech {
  name: string;
  short: string;
  category: string;
  color: string;
}

export interface SkillCategory {
  number: string;
  title: string;
  items: {
    name: string;
    short: string;
    color: string;
  }[];
}

export type ProjectCategory = 'Portals & Apps' | 'ERP & FinTech' | 'Personal Projects';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  period: string;
  featured: boolean;
  liveUrl?: string;
  summary: string;
  contributions: string[];
  stack: string[];
  architecture: {
    frontend: string;
    backend: string;
    dataLayer: string;
    impact: string;
  };
  visualTheme:
    | 'pbgrp'
    | 'jonosheba'
    | 'skycrm'
    | 'eps'
    | 'tourist'
    | 'beacon'
    | 'ossl'
    | 'garments'
    | 'vat'
    | 'bizcrazee'
    | 'azra'
    | 'bondhu'
    | 'madrasa'
    | 'bdgarments'
    | 'qavyvren'
    | 'designpaints';
  slides: {
    title: string;
    caption: string;
    metrics: { label: string; value: string }[];
  }[];
}

export interface EducationItem {
  badge: string;
  title: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  website?: string;
  details: string[];
}

export const PROFILE = {
  name: 'Omar Faruq',
  brandMark: 'OMAR',
  monogram: 'O',
  title: 'Full-Stack .NET & Angular System Engineer',
  signatureRole: 'Full-Stack .NET & Angular Engineer',
  location: 'Dhaka, Bangladesh',
  statusText: 'DHAKA, BANGLADESH · 6+ YEARS EXPERIENCE',
  contactStatus: 'Dhaka, Bangladesh · open to remote & enterprise roles',
  typewriterPhrases: [
    'enterprise ERP platforms',
    'secure payment gateways',
    'high-throughput .NET APIs',
    'real-time SignalR portals',
    'optimized SQL Server engines',
  ],
  bio: 'Full-stack .NET and Angular engineer with 6+ years of industry experience. Skilled in building secure payment platforms, large-scale ERPs, and high-performance databases. Focused on clean code and reliable, scalable web applications.',
  email: 'faruqueumar512@gmail.com',
  phone: '(+880) 1821521015',
  whatsappDisplay: '+880 1821-521015',
  whatsappUrl: 'https://wa.me/8801821521015',
  linkedinUrl: 'https://www.linkedin.com/in/omar-faruq-8b93971b4/',
  linkedinHandle: 'linkedin.com/in/omar-faruq-8b93971b4',
  homeAddress: 'Laksam, 3570 Cumilla, Bangladesh',
  languages: [
    { name: 'Bengali', level: 'Mother Tongue' },
    { name: 'English', level: 'B2 Independent User (Listening, Reading, Writing, Spoken)' },
  ],
};

export const STATS = [
  { value: '6+', label: 'Years industry experience' },
  { value: '16+', label: 'Enterprise & personal systems' },
  { value: '60×', label: 'Batch query gain (2h → 2m)' },
  { value: 'NBR', label: 'Compliant VAT & FinTech' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'skytech',
    period: '01/10/2025 – Current',
    isCurrent: true,
    role: 'Software Developer',
    company: 'SkyTech Global Ltd.',
    location: 'Dhaka, Bangladesh',
    website: 'www.skytechbpo.com',
    email: 'office@skytechbpo.com',
    department: 'Software Development',
    highlights: [
      'Architected and delivered scalable, enterprise-grade web solutions and RESTful Web APIs using ASP.NET Core (.NET 7/9/10), C#, and Angular (v14–19) following Clean Architecture and CQRS/MediatR patterns.',
      'Engineered Jonosheba (6-tier governance hierarchy, Leaflet GIS hotspots, RBAC), Prime Bank Foundation Research Grant Portal (JSON form builder, AG Grid, SignalR alerts), and Sky CRM (Chart.js, multi-tenant ASP.NET Identity + JWT).',
      'Designed NBR-compliant VAT Management modules with statutory Mushak invoice generation and tuned SQL Server stored procedures, indexing strategies, and transactional integrity.',
    ],
    technologies: [
      'C#',
      'ASP.NET Core 7/9/10',
      'Angular 19',
      'CQRS & MediatR',
      'SignalR',
      'SQL Server',
      'EF Core',
      'Dapper',
      'AG Grid',
      'Leaflet Maps',
      'JWT',
    ],
  },
  {
    id: 'eps',
    period: '01/06/2024 – 30/09/2025',
    isCurrent: false,
    role: 'Software Developer',
    company: 'EPS - Easy Payment System',
    location: 'Dhaka, Bangladesh',
    website: 'www.eps.com.bd',
    email: 'support@eps.com.bd',
    department: 'Information Technology',
    highlights: [
      'Architected high-throughput RESTful APIs using ASP.NET Core 7, C#, and Clean Architecture following SOLID principles for digital payment gateways (e-commerce, utility bills, mobile recharge, bank transfers).',
      'Developed the full-stack solution for Bangladesh Tourist Police App & Web Admin Portal, mapping emergency zones and syncing real-time safety data with mobile platforms.',
      'Optimized Beacon ERP database queries and background schedulers (cutting attendance batch processing from 2 hours to 2 minutes) and built OSSL Sales Force ERP across SQL Server and MySQL.',
    ],
    technologies: [
      'C#',
      'ASP.NET Core 7',
      'Web API & MVC',
      'Angular',
      'SQL Server',
      'MySQL',
      'EF Core',
      'Dapper',
      'JWT',
      'Repository Pattern',
      'IIS',
    ],
  },
  {
    id: 'aplos',
    period: '01/11/2021 – 31/05/2024',
    isCurrent: false,
    role: 'Software Developer',
    company: 'Aplos Global Ltd.',
    location: 'Dhaka, Bangladesh',
    highlights: [
      'Spearheaded backend development and database architecture for an enterprise Garments ERP suite tailored for export-oriented apparel manufacturing.',
      'Engineered Accounting & Finance (multi-currency ledgers, vouchers), HR & Payroll (biometric attendance, salary disbursement), BOQ & Costing, Order Management, Production Planning, and Commercial/LC Logistics modules.',
      'Built multi-dimensional Syncfusion Reports backed by optimized SQL Server stored procedures, performed query tuning and table indexing, and trained departmental heads.',
    ],
    technologies: [
      'C#',
      'ASP.NET MVC',
      'ADO.NET',
      'Entity Framework',
      'SQL Server',
      'AngularJS',
      'Dapper',
      'Stored Procedures',
      'Syncfusion Reports',
    ],
  },
  {
    id: 'uy-systems',
    period: '01/11/2019 – 31/10/2021',
    isCurrent: false,
    role: 'Software Developer',
    company: 'UY Systems Ltd.',
    location: 'Dhaka, Bangladesh',
    website: 'www.uysystems.com',
    email: 'info@uysys.com',
    department: 'Information Technology',
    highlights: [
      'Developed and maintained NBR-enlisted national VAT Management Software complying strictly with National Board of Revenue regulatory standards in Bangladesh.',
      'Engineered automated tax computation, Mushak VAT invoice generation, ledger balance reconciliations, and relational audit log tracking using ASP.NET MVC, ADO.NET, SQL Server, AngularJS, and Crystal Reports.',
      'Conducted on-site client software implementations and trained corporate financial officers.',
    ],
    technologies: [
      'C#',
      'ASP.NET MVC',
      'Entity Framework',
      'ADO.NET',
      'AngularJS',
      'SQL Server',
      'Crystal Reports',
    ],
  },
];

export const ORBIT_TECHS: OrbitTech[] = [
  { name: 'C#', short: 'C#', category: 'BACKEND & RUNTIME', color: '#9b4f96' },
  { name: '.NET 7/9/10', short: '.NET', category: 'BACKEND & RUNTIME', color: '#512bd4' },
  { name: 'ASP.NET Core', short: 'API', category: 'BACKEND & APIS', color: '#00e879' },
  { name: 'Angular 19', short: 'Ng', category: 'FRONTEND FRAMEWORKS', color: '#dd0031' },
  { name: 'TypeScript', short: 'TS', category: 'LANGUAGES', color: '#3178c6' },
  { name: 'JavaScript', short: 'JS', category: 'LANGUAGES', color: '#f7df1e' },
  { name: 'SQL Server', short: 'SQL', category: 'DATA & STORAGE', color: '#cc2927' },
  { name: 'MySQL', short: 'My', category: 'DATA & STORAGE', color: '#4479a1' },
  { name: 'EF Core', short: 'EF', category: 'ORM & DATA ACCESS', color: '#20d9c2' },
  { name: 'Dapper', short: 'Dp', category: 'ORM & DATA ACCESS', color: '#00e879' },
  { name: 'CQRS & MediatR', short: 'CQ', category: 'ARCHITECTURE', color: '#b8ff45' },
  { name: 'SignalR', short: 'SR', category: 'REAL-TIME', color: '#38bdf8' },
  { name: 'AG Grid', short: 'AG', category: 'UI DATA SYSTEMS', color: '#ff8a00' },
  { name: 'Leaflet GIS', short: 'Lf', category: 'GEOSPATIAL UI', color: '#199900' },
  { name: 'Chart.js', short: 'Ch', category: 'ANALYTICS UI', color: '#ff6384' },
  { name: 'Tailwind CSS', short: 'TW', category: 'STYLING & UI', color: '#38bdf8' },
  { name: 'JWT & Identity', short: 'JW', category: 'SECURITY & RBAC', color: '#fbbf24' },
  { name: 'Git & IIS', short: 'Gt', category: 'DEVOPS & DEPLOY', color: '#f05032' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    title: 'BACKEND & ARCHITECTURE',
    items: [
      { name: 'C# (.NET 7/9/10)', short: 'C#', color: '#9b4f96' },
      { name: 'ASP.NET Core Web API', short: 'API', color: '#00e879' },
      { name: 'ASP.NET MVC', short: 'MVC', color: '#512bd4' },
      { name: 'CQRS & MediatR', short: 'CQ', color: '#b8ff45' },
      { name: 'Clean Architecture', short: 'CA', color: '#20d9c2' },
      { name: 'Repository Pattern', short: 'RP', color: '#8af0dc' },
      { name: 'Microsoft SignalR', short: 'SR', color: '#38bdf8' },
      { name: 'RESTful Services', short: 'RS', color: '#00e879' },
    ],
  },
  {
    number: '02',
    title: 'FRONTEND & VISUALIZATION',
    items: [
      { name: 'Angular (v14–19)', short: 'Ng', color: '#dd0031' },
      { name: 'AngularJS', short: 'Ng1', color: '#e23237' },
      { name: 'TypeScript', short: 'TS', color: '#3178c6' },
      { name: 'JavaScript', short: 'JS', color: '#f7df1e' },
      { name: 'Tailwind CSS', short: 'TW', color: '#38bdf8' },
      { name: 'AG Grid', short: 'AG', color: '#ff8a00' },
      { name: 'Leaflet Maps (GIS)', short: 'Lf', color: '#199900' },
      { name: 'Chart.js', short: 'Ch', color: '#ff6384' },
    ],
  },
  {
    number: '03',
    title: 'DATA, ORM & REPORTING',
    items: [
      { name: 'Microsoft SQL Server', short: 'SQL', color: '#cc2927' },
      { name: 'MySQL', short: 'My', color: '#4479a1' },
      { name: 'Entity Framework Core', short: 'EF', color: '#20d9c2' },
      { name: 'Dapper Micro-ORM', short: 'Dp', color: '#00e879' },
      { name: 'ADO.NET & LINQ', short: 'LQ', color: '#60a5fa' },
      { name: 'Stored Procs & Triggers', short: 'SP', color: '#f59e0b' },
      { name: 'Syncfusion Reports', short: 'Sy', color: '#8b5cf6' },
      { name: 'Crystal Reports', short: 'CR', color: '#34d399' },
    ],
  },
  {
    number: '04',
    title: 'SECURITY, OPS & WORKFLOW',
    items: [
      { name: 'ASP.NET Identity', short: 'ID', color: '#fbbf24' },
      { name: 'JWT Authentication', short: 'JW', color: '#f97316' },
      { name: 'Granular RBAC', short: 'RB', color: '#00e879' },
      { name: 'DB Schedulers', short: 'SC', color: '#20d9c2' },
      { name: 'Connection Pooling', short: 'CP', color: '#38bdf8' },
      { name: 'IIS Server Hosting', short: 'IIS', color: '#a78bfa' },
      { name: 'Git Version Control', short: 'Gt', color: '#f05032' },
      { name: 'Agile / SDLC', short: 'AGL', color: '#b8ff45' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pbgrp',
    title: 'Prime Bank Foundation Research Grant Portal',
    subtitle: 'ENTERPRISE GRANT WORKFLOW ENGINE',
    category: 'Portals & Apps',
    period: '08/2026 – Current',
    featured: true,
    summary:
      'End-to-end Research Grant Management Portal featuring configurable multi-stage approval workflows, JSON-driven form builders, AG Grid tables, and SignalR messaging.',
    contributions: [
      'Built a configurable multi-stage grant lifecycle workflow engine with sequence ordering, conditional approval thresholds, and automated stage progression.',
      'Engineered JSON-driven multi-tab grant application forms supporting custom schemas, document uploads (CV, proposals), and draft saving.',
      'Developed evaluation workflows for reviewers and supervisors, including committee formation, member assignments, and approval matrices.',
      'Integrated Microsoft SignalR for bidirectional messaging between applicants and review committees, with WhatsApp and SMS/Email OTP alerts.',
      'Integrated AG Grid with server-side pagination, complex filtering, and action toolbars for high-performance data processing.',
    ],
    stack: ['Angular', 'ASP.NET Core Web API', 'SignalR', 'EF Core', 'AG Grid', 'Tailwind CSS', 'JWT'],
    architecture: {
      frontend: 'Angular SPA with JSON schema-driven multi-tab form engine and AG Grid server-side grids',
      backend: 'ASP.NET Core Web API with configurable workflow engine & SignalR hubs',
      dataLayer: 'Entity Framework Core managing dynamic schemas, audit stages, and committee matrices',
      impact: 'Automated end-to-end grant calls, evaluation matrices, and real-time WhatsApp/SMS/OTP alerts',
    },
    visualTheme: 'pbgrp',
    slides: [
      {
        title: 'Multi-Stage Workflow Engine',
        caption: 'Sequence-ordered evaluation stages with conditional approval thresholds and matrix routing.',
        metrics: [
          { label: 'Workflow', value: 'Multi-Tier' },
          { label: 'Real-Time', value: 'SignalR + OTP' },
          { label: 'Forms', value: 'Dynamic JSON' },
        ],
      },
      {
        title: 'Dynamic JSON Schema Builder',
        caption: 'Multi-tab grant applications supporting draft saving, CV/proposal uploads, and reviewer scoring.',
        metrics: [
          { label: 'Grid', value: 'AG Grid SSR' },
          { label: 'Auth', value: 'JWT + RBAC' },
          { label: 'Alerts', value: 'WhatsApp / SMS' },
        ],
      },
    ],
  },
  {
    id: 'jonosheba',
    title: 'Jonosheba — Citizen Service & Complaint Portal',
    subtitle: 'CIVIC GOVERNANCE & GIS PLATFORM',
    category: 'Portals & Apps',
    period: '03/2026 – 09/2026',
    featured: true,
    summary:
      'Scalable public complaint management and citizen service platform spanning a 6-tier administrative hierarchy with Leaflet GIS hotspot mapping and CQRS architecture.',
    contributions: [
      'Engineered a 6-tier administrative structure (Division to Village) with dynamic drag-and-drop sort ordering, tree views, and custom area transfer workflows.',
      'Built end-to-end complaint lifecycle tracking (Pending, In-Progress, Resolved, Rejected), incident media attachments, and real-time history timelines.',
      'Integrated OpenStreetMap and Leaflet for geographic incident mapping, category filtering, and hotspot location visualization.',
      'Implemented role-based access control (RBAC) across administrative tiers (Super Admin to Citizen) with customizable menu visibility.',
      'Built analytical dashboards tracking complaint resolution metrics, category breakdowns, and resolution time cards.',
    ],
    stack: ['Angular 19', 'ASP.NET Core 9 / .NET 10', 'CQRS & MediatR', 'EF Core', 'SQL Server', 'Leaflet Maps', 'JWT'],
    architecture: {
      frontend: 'Angular 19 with drag-and-drop 6-tier hierarchy trees, Leaflet GIS maps, and Lucide Icons',
      backend: 'ASP.NET Core 9 / .NET 10 Web API structured with CQRS & MediatR pipelines',
      dataLayer: 'SQL Server + EF Core maintaining strict relational integrity across Division-to-Village boundaries',
      impact: 'Transparent civic governance with real-time SLA tracking and geospatial incident clustering',
    },
    visualTheme: 'jonosheba',
    slides: [
      {
        title: '6-Tier Administrative Tree',
        caption: 'Division-to-Village hierarchy with drag-and-drop ordering and relational area transfer workflows.',
        metrics: [
          { label: 'Hierarchy', value: '6 Tiers' },
          { label: 'Pattern', value: 'CQRS / MediatR' },
          { label: 'GIS', value: 'Leaflet + OSM' },
        ],
      },
      {
        title: 'Geospatial Hotspot Analytics',
        caption: 'Live complaint status timelines, media evidence attachments, and resolution KPIs.',
        metrics: [
          { label: 'Framework', value: 'Angular 19' },
          { label: 'API', value: '.NET 9 / 10' },
          { label: 'Access', value: 'Tiered RBAC' },
        ],
      },
    ],
  },
  {
    id: 'eps-gateway',
    title: 'Easy Payment System (Payment Gateway)',
    subtitle: 'HIGH-CONCURRENCY FINTECH GATEWAY',
    category: 'ERP & FinTech',
    period: '06/2024 – 09/2025',
    featured: true,
    summary:
      'Secure digital payment gateway supporting merchant checkouts, utility bills, mobile recharge, and inter-bank transfers with fault-tolerant async processing.',
    contributions: [
      'Architected and developed secure, scalable RESTful Web APIs following Clean Architecture and SOLID principles.',
      'Engineered high-concurrency payment services using async/await, connection pooling, caching, and rate limiting for fault-tolerant transaction processing.',
      'Secured transaction endpoints with token-based authentication using ASP.NET Identity and JWT.',
      'Integrated third-party commercial bank APIs, mobile financial services (MFS), and automated transaction reconciliation pipelines.',
    ],
    stack: ['C#', 'ASP.NET Core Web API', 'SQL Server', 'Dapper', 'EF Core', 'Repository Pattern', 'JWT', 'IIS'],
    architecture: {
      frontend: 'Merchant checkout integrations & bank/MFS callback interfaces',
      backend: 'Clean Architecture .NET Core API with async concurrency, rate limiting, and caching',
      dataLayer: 'SQL Server powered by Dapper + EF Core hybrid queries and automated reconciliation pipelines',
      impact: 'Fault-tolerant multi-channel settlement across commercial banks and mobile financial services',
    },
    visualTheme: 'eps',
    slides: [
      {
        title: 'Payment Routing & Settlement',
        caption: 'Async/await transaction pipeline connecting merchants, commercial banks, and MFS providers.',
        metrics: [
          { label: 'Security', value: 'JWT + Identity' },
          { label: 'Resilience', value: 'Rate-Limited' },
          { label: 'ORM', value: 'Dapper + EF' },
        ],
      },
      {
        title: 'Automated Reconciliation',
        caption: 'Connection pooling and ledger verification pipelines minimizing settlement discrepancy.',
        metrics: [
          { label: 'Channels', value: 'Bank + MFS' },
          { label: 'Host', value: 'IIS Cluster' },
          { label: 'Architecture', value: 'Clean + SOLID' },
        ],
      },
    ],
  },
  {
    id: 'sky-crm',
    title: 'Sky CRM — Google Ad Agency Dashboard',
    subtitle: 'MULTI-TENANT AD ANALYTICS SAAS',
    category: 'Portals & Apps',
    period: '02/2024 – Current',
    featured: false,
    summary:
      'Multi-tenant agency dashboard for Google Ad Management, client portfolio tracking, server-side AG Grid tables, and Chart.js revenue & commission analytics.',
    contributions: [
      'Engineered real-time tracking of active ad campaigns, client retention rates, and monthly revenue performance.',
      'Developed interactive Chart.js financial visualizations for Revenue & Commissions across Total Revenue, Ad Spend, and Commissions.',
      'Built high-performance AG Grid portfolios (Plans, Monthly Spend, Status) featuring server-side pagination and sorting.',
      'Designed optimized LINQ/EF Core and Dapper APIs for low-latency Quick Stats and Campaign/Ad Group lifecycle management.',
      'Secured the multi-tenant platform with ASP.NET Identity, JWT authentication, and RBAC.',
    ],
    stack: ['C#', 'ASP.NET Core Web API', 'Angular', 'TypeScript', 'SQL Server', 'EF Core', 'Dapper', 'AG Grid', 'Chart.js'],
    architecture: {
      frontend: 'Angular + TypeScript with Chart.js financial graphs and AG Grid server-side portfolios',
      backend: 'Multi-tenant ASP.NET Core Web API with Identity, JWT, and RBAC',
      dataLayer: 'SQL Server aggregated via LINQ, EF Core, and Dapper for instant Quick Stats',
      impact: 'Unified campaign lifecycle tracking and automated agency commission visibility',
    },
    visualTheme: 'skycrm',
    slides: [
      {
        title: 'Revenue & Commission Intelligence',
        caption: 'Interactive Chart.js tracking Total Revenue, Ad Spend costs, and monthly agency retention.',
        metrics: [
          { label: 'Tenancy', value: 'Multi-Tenant' },
          { label: 'Charts', value: 'Chart.js' },
          { label: 'Tables', value: 'Ag-Grid SSR' },
        ],
      },
    ],
  },
  {
    id: 'beacon-erp',
    title: 'Beacon ERP — Garments Industry Automation',
    subtitle: 'HIGH-SCALE BATCH & WORKFLOW ERP',
    category: 'ERP & FinTech',
    period: '06/2024 – 09/2025',
    featured: false,
    summary:
      'Garments enterprise ERP covering procurement, biometric attendance, budget tracking, and task ticketing—featuring a 60× attendance batch optimization.',
    contributions: [
      'Attendance Batch Optimization: Reduced attendance batch processing time from 2 hours to 2 minutes via optimized SQL queries, indexing, and automated schedulers.',
      'Streamlined procurement workflows and enhanced multi-tier approval hierarchies.',
      'Designed a Real-Time Task Management system with inbox/sent workflows, progress tracking, and automated issue-ticketing for blockers.',
      'Built real-time monthly budget and cost-tracking analytical reports.',
    ],
    stack: ['C#', 'ASP.NET Core 7 MVC', 'MySQL', 'LINQ', 'EF Core', 'Dapper', 'Stored Procedures', 'DB Schedulers'],
    architecture: {
      frontend: 'ASP.NET Core 7 MVC task inbox, procurement approvals, and budget dashboards',
      backend: 'Modular MVC + Dapper/EF Core services with background database schedulers',
      dataLayer: 'MySQL stored procedures, composite indexing, and automated triggers',
      impact: 'Reduced attendance batch processing runtime by 98.3% (2 hours down to 2 minutes)',
    },
    visualTheme: 'beacon',
    slides: [
      {
        title: '60× Attendance Batch Optimization',
        caption: 'Refactored SQL logic, indexing, and DB schedulers reducing 2-hour batches to 2 minutes.',
        metrics: [
          { label: 'Before', value: '120 mins' },
          { label: 'After', value: '2 mins' },
          { label: 'Database', value: 'MySQL' },
        ],
      },
    ],
  },
  {
    id: 'tourist-police',
    title: 'Tourist Police App & Web Admin Portal',
    subtitle: 'NATIONAL EMERGENCY RESPONSE PORTAL',
    category: 'Portals & Apps',
    period: '06/2024 – 09/2025',
    featured: false,
    summary:
      'First full-stack digital solution for the Bangladesh Tourist Police to assist domestic and foreign tourists, track emergency zones, and sync with mobile apps.',
    contributions: [
      'Designed relational database schemas and RESTful backend APIs for police stations, tourist profiles, emergency security zones, and nearby facilities.',
      'Developed an administrative web management panel in Angular to visualize real-time tourist safety data and synchronize with mobile platforms.',
      'Built location-based tracking features to map tourist support desks and handle rapid incident reporting.',
    ],
    stack: ['C#', 'ASP.NET Web API', 'SQL Server', 'EF Core', 'Dapper', 'Angular', 'Repository Pattern'],
    architecture: {
      frontend: 'Angular admin panel with template-driven forms and location-based desk mapping',
      backend: 'ASP.NET Web API with Repository Pattern syncing mobile and web endpoints',
      dataLayer: 'SQL Server relational schemas for stations, emergency zones, and incident logs',
      impact: 'First centralized digital emergency-response bridge for Bangladesh Tourist Police',
    },
    visualTheme: 'tourist',
    slides: [
      {
        title: 'Emergency Zone & Desk Mapping',
        caption: 'Real-time synchronization between tourist mobile apps and command admin portals.',
        metrics: [
          { label: 'Platform', value: 'Web + Mobile' },
          { label: 'Domain', value: 'Public Safety' },
          { label: 'Stack', value: '.NET + Angular' },
        ],
      },
    ],
  },
  {
    id: 'ossl-erp',
    title: 'OSSL Sales Force ERP System',
    subtitle: 'POS, SUPPLY CHAIN & FIELD HRMS',
    category: 'ERP & FinTech',
    period: '06/2024 – 09/2025',
    featured: false,
    summary:
      'Scalable sales force and distribution ERP covering POS billing, dealer mobile APIs, supply chain inventory, and location-based field HRMS attendance.',
    contributions: [
      'Point of Sale (POS): Implemented invoice hold, sales reporting, payment integration, and payroll-linked product suggestions.',
      'Mobile App Backend: Engineered Web APIs for dealer connectivity, mobile attendance, leave applications, and push notifications.',
      'Supply Chain Management: Built modules for client/supplier onboarding, invoice pads, return orders, inventory control, and raw material tracking.',
      'Location-Based HRMS: Developed real-time field attendance and activity tracking.',
    ],
    stack: ['C#', 'ASP.NET Core 7 MVC', 'Web API', 'MySQL', 'LINQ', 'EF Core'],
    architecture: {
      frontend: 'ASP.NET Core 7 MVC POS & supply chain management console',
      backend: 'Unified MVC + REST Web APIs serving web POS and mobile dealer clients',
      dataLayer: 'MySQL transactional schemas via EF Core and LINQ',
      impact: 'Connected dealer field operations, POS billing, and geo-verified HRMS in one platform',
    },
    visualTheme: 'ossl',
    slides: [
      {
        title: 'POS & Dealer Distribution Network',
        caption: 'Invoice hold, raw material tracking, and real-time location HRMS for field teams.',
        metrics: [
          { label: 'Modules', value: 'POS + SCM + HR' },
          { label: 'API', value: 'Dealer Mobile' },
          { label: 'Engine', value: '.NET 7 + MySQL' },
        ],
      },
    ],
  },
  {
    id: 'garments-erp',
    title: 'Enterprise Garments ERP Suite',
    subtitle: 'END-TO-END APPAREL MANUFACTURING',
    category: 'ERP & FinTech',
    period: '11/2021 – 05/2024',
    featured: false,
    summary:
      'Comprehensive export-oriented apparel manufacturing ERP spanning multi-currency finance, biometric payroll, BOQ costing, line allocation, and LC logistics.',
    contributions: [
      'Accounting & Finance: Built multi-currency ledgers, voucher entries, and VAT-compliant financial records.',
      'HR & Payroll: Integrated biometric attendance, automated salary generation, employee profiling, and statutory compliance.',
      'BOQ & Costing: Engineered Bill of Quantities calculation modules for fabric/trim consumption and wastage forecasting.',
      'Production Planning & Commercial: Developed floor line allocation dashboards, import/export documentation, shipment tracking, and Letter of Credit (LC) workflows.',
      'Reporting: Generated complex multi-dimensional reports using Syncfusion Reports and optimized SQL Server stored procedures.',
    ],
    stack: ['C#', 'ASP.NET MVC', 'ADO.NET', 'Entity Framework', 'SQL Server', 'AngularJS', 'Dapper', 'Syncfusion Reports'],
    architecture: {
      frontend: 'AngularJS + ASP.NET MVC operational dashboards and Syncfusion report viewers',
      backend: 'Modular ASP.NET MVC enterprise services across 6 manufacturing departments',
      dataLayer: 'SQL Server stored procedures, ADO.NET, Entity Framework, and Dapper',
      impact: 'Digitized end-to-end export apparel workflows from yarn/BOQ costing to LC shipment',
    },
    visualTheme: 'garments',
    slides: [
      {
        title: '6-Department Apparel Architecture',
        caption: 'Accounting, HR/Payroll, BOQ Costing, Line Planning, LC Logistics, and Syncfusion BI.',
        metrics: [
          { label: 'Departments', value: '6 Core Suites' },
          { label: 'Reporting', value: 'Syncfusion' },
          { label: 'Scale', value: 'Export Apparel' },
        ],
      },
    ],
  },
  {
    id: 'vat-software',
    title: 'VAT Management Software (NBR Enlisted)',
    subtitle: 'STATUTORY TAX & MUSHAK COMPLIANCE',
    category: 'ERP & FinTech',
    period: '11/2019 – 10/2021',
    featured: false,
    summary:
      'National Board of Revenue (NBR) enlisted enterprise VAT software automating tax computations, Mushak 6.3 invoices, and statutory audit trails.',
    contributions: [
      'Accounting & Tax Compliance: Developed VAT-compliant ledgers, vouchers, and statutory return modules with automated tax computations.',
      'Sales & Purchase: Designed modules for automated VAT invoice generation (Mushak 6.3), supplier/customer tax management, and return reports.',
      'Order Management: Streamlined purchase order workflows with VAT-inclusive pricing, delivery tracking, and payment reconciliations.',
      'Audit & Reporting: Generated statutory VAT returns, Mushak reports, and audit logs using Crystal Reports and dynamic SQL views.',
      'Stored Procedures & Triggers: Programmed stored procedures and database triggers ensuring transaction integrity and audit trails.',
    ],
    stack: ['C#', 'ASP.NET MVC', 'Entity Framework', 'ADO.NET', 'AngularJS', 'SQL Server', 'Crystal Reports'],
    architecture: {
      frontend: 'AngularJS + ASP.NET MVC accounting & Mushak invoicing screens',
      backend: 'ASP.NET MVC business compliance engine aligned to Bangladesh NBR statutes',
      dataLayer: 'SQL Server triggers, stored procedures, dynamic views, and Crystal Reports',
      impact: 'Deployed on-site across corporate finance teams with 100% NBR Mushak compliance',
    },
    visualTheme: 'vat',
    slides: [
      {
        title: 'NBR Statutory Compliance Engine',
        caption: 'Automated Mushak 6.3 generation, ledger reconciliation, and trigger-enforced audit logs.',
        metrics: [
          { label: 'Certification', value: 'NBR Enlisted' },
          { label: 'Reports', value: 'Crystal + SQL' },
          { label: 'Forms', value: 'Mushak 6.3' },
        ],
      },
    ],
  },
  {
    id: 'design-paints-bd',
    title: 'Design Paints BD (Khan Enterprise)',
    subtitle: 'BILINGUAL ANGULAR SSG STUDIO WEBSITE',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: false,
    liveUrl: 'https://design-paints-bd.netlify.app/en',
    summary:
      'SEO-optimized bilingual (EN/বাংলা) Angular 22 SSG website for a Dhaka decorative wall painting, waterproofing, and renovation studio featuring a color & texture catalog and Before/After slider.',
    contributions: [
      'Engineered a bilingual (/en and /bn) Angular 22 static site (@angular/ssr + postbuild SEO script) with full Bengali translations, searchable projects, and filterable gallery lightbox.',
      'Built a Color & Texture Catalog (/en/catalog) featuring decorative texture filters, architectural hex color swatches, curated design collections, and a Before & After comparison slider.',
      'Created a client-side Quotation Brief Builder (/en/request-quote) prefilling design references and formatting structured briefs for Phone, WhatsApp, Email, or Facebook handoff.',
    ],
    stack: ['Angular 22', 'Angular SSR / SSG', 'Tailwind CSS 4', 'TypeScript', 'Bilingual (EN/BN)', 'SEO', 'Netlify'],
    architecture: {
      frontend: 'Angular 22 + Tailwind CSS 4 bilingual UI with Before/After slider, catalog filters & gallery lightbox',
      backend: 'Static SSG build (@angular/ssr + postbuild-seo.mjs) with zero server dependency',
      dataLayer: 'Structured services, texture collections, hex swatches, and design-prefilled quote state',
      impact: 'SEO-ready bilingual presence live on Netlify for Khan Enterprise in Uttara, Dhaka',
    },
    visualTheme: 'designpaints',
    slides: [
      {
        title: 'Bilingual Catalog & Quote Brief Builder',
        caption: 'Angular 22 SSG showcase with EN/বাংলা routing, hex color swatches, and Before/After slider.',
        metrics: [
          { label: 'Framework', value: 'Angular 22' },
          { label: 'Build', value: 'SSG + SEO' },
          { label: 'Hosting', value: 'Netlify' },
        ],
      },
    ],
  },
  {
    id: 'qavyvren-store',
    title: 'Qavyvren — Fashion, Fragrance & Lifestyle Store',
    subtitle: 'FULL-STACK SERVERLESS E-COMMERCE',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: true,
    liveUrl: 'https://qavyvren-store.netlify.app/',
    summary:
      'Full-stack bilingual (English/Bangla) lifestyle storefront for signature Eau de Parfum and handcrafted Aarong cotton wear, powered by React 19, Netlify Functions, and Netlify Database.',
    contributions: [
      'Built a multi-page React 19 storefront (Shop, Lookbook, Track Order, Style Guide, Our Story, Checkout) with bilingual EN/বাংলা switching and slide-over Cart drawer.',
      'Engineered a 3-step /checkout flow with district delivery pricing, coupon support, order tracking (Track Your Order), and payment options for bKash, Nagad, Rocket, and Cash on Delivery.',
      'Implemented serverless backend endpoints and persistent order/catalog storage using Netlify Functions and Netlify Database (@netlify/database).',
    ],
    stack: ['React 19', 'React Router 7', 'Tailwind CSS 4', 'Netlify Functions', 'Netlify Database', 'Bilingual (EN/BN)'],
    architecture: {
      frontend: 'React 19 + React Router 7 + Tailwind CSS 4 bilingual storefront with slide-over cart & concierge',
      backend: 'Netlify Functions serverless API handling order placement, tracking, and catalog routes',
      dataLayer: 'Netlify Database (@netlify/database) persisting products, coupons, and customer orders',
      impact: 'Live production D2C storefront on Netlify supporting nationwide Bangladesh COD & MFS payments',
    },
    visualTheme: 'qavyvren',
    slides: [
      {
        title: 'Storefront, Cart & /checkout Flow',
        caption: 'Bilingual EN/বাংলা commerce platform with Netlify Functions + Netlify Database.',
        metrics: [
          { label: 'Frontend', value: 'React 19 + Vite' },
          { label: 'Backend', value: 'Netlify DB' },
          { label: 'Payments', value: 'bKash / COD' },
        ],
      },
    ],
  },
  {
    id: 'bizcrazee',
    title: 'Biz Crazee — Multi-Vendor Marketplace',
    subtitle: 'B2C E-COMMERCE & SELLER PLATFORM',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: true,
    liveUrl: 'https://bizcrazee.com/',
    summary:
      'Multi-category Bangladeshi B2C & multi-vendor online marketplace featuring seller onboarding, wishlist/cart drawers, QR product scanning, and local payment support.',
    contributions: [
      'Built storefront discovery across categories (Electronics, Fashion, Plants, Gadgets, Groceries, Home & Living) with curated Mega Value, Featured, and Most Reviewed grids.',
      'Implemented slide-over Cart & Wishlist drawers, QR Code Scanner, customer account portal (Sign in, Registration, My Orders), and Become a Seller onboarding.',
      'Integrated BDT (৳) checkout supporting Cash on Delivery, bKash, Rocket, Nagad, Visa, and Mastercard across Bangladesh.',
    ],
    stack: ['E-Commerce', 'Multi-Vendor', 'Wishlist & Cart', 'QR Scanner', 'bKash / Nagad', 'COD Checkout'],
    architecture: {
      frontend: 'Responsive storefront with category carousels, search, wishlist, and slide-over cart drawer',
      backend: 'Multi-vendor marketplace catalog, order management, and seller onboarding workflows',
      dataLayer: 'BDT pricing, product reviews, favorites, and nationwide order tracking',
      impact: 'Live Bangladeshi B2C marketplace supporting local mobile wallets and multi-seller commerce',
    },
    visualTheme: 'bizcrazee',
    slides: [
      {
        title: 'Marketplace Storefront & Checkout',
        caption: 'Full-featured B2C catalog with QR scanner, seller portal, and local MFS payment rails.',
        metrics: [
          { label: 'Currency', value: 'BDT (৳)' },
          { label: 'Payments', value: 'bKash / Card' },
          { label: 'Status', value: 'Live Prod' },
        ],
      },
    ],
  },
  {
    id: 'azra-group',
    title: 'Azra Group — Lab & ISO Accreditation',
    subtitle: 'B2B CORPORATE & CATALOG PLATFORM',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: true,
    liveUrl: 'https://azra-website-seven.vercel.app/',
    summary:
      'B2B corporate showcase and filterable laboratory consumables catalog for Azra Enterprise & Azratech International Ltd. with an interactive 6-phase ISO consultancy stepper.',
    contributions: [
      'Built a dark-mode scientific Angular SPA showcasing textile/lab chemicals, Azra-branded consumables, and garments accessories.',
      'Engineered an interactive 6-phase ISO accreditation consultancy stepper (Gap Analysis, Documentation, Training, Internal Audit, Assessment, Supply).',
      'Developed filterable laboratory catalog tabs (Azra brand, Filtration, Sample Prep, Vials & Racks, Plasticware), brand marquee, and quote/WhatsApp CTAs.',
    ],
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Interactive Stepper', 'Catalog Filter', 'Vercel'],
    architecture: {
      frontend: 'Angular SPA with scientific dark theme, draggable cards, and interactive ISO stepper',
      backend: 'Quote request workflow and WhatsApp direct B2B consultation routing',
      dataLayer: 'Structured laboratory consumables catalog across 5 filtration & sample-prep categories',
      impact: 'Unified Azra Group brand family showcase and B2B accreditation lead portal',
    },
    visualTheme: 'azra',
    slides: [
      {
        title: 'ISO Consultancy & Lab Catalog',
        caption: '6-phase interactive accreditation stepper paired with filterable lab consumables.',
        metrics: [
          { label: 'Framework', value: 'Angular' },
          { label: 'ISO Phases', value: '6 Steps' },
          { label: 'Hosting', value: 'Vercel' },
        ],
      },
    ],
  },
  {
    id: 'bondhu-rent-a-car',
    title: 'Bondhu Rent A Car — Dhaka Booking',
    subtitle: '24/7 AC CAR RENTAL & DISPATCH',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: false,
    liveUrl: 'https://bondhu-rent-a-car.vercel.app/',
    summary:
      'Bilingual (Bengali/English) 24/7 AC car rental and airport transfer website in Uttara, Dhaka featuring multi-mode trip booking, fleet showcase, and WhatsApp dispatch.',
    contributions: [
      'Built an interactive booking widget supporting Car Rental & Airport Rental modes across One Way, Round Trip, and Hourly packages.',
      'Implemented instant Bengali/English language switching, tabbed Travel & Corporate services, and fleet showcase (Sedan, Hatchback, Toyota Hiace).',
      'Integrated direct WhatsApp fare links, travel blog, driver/owner partner onboarding, and floating Call/WhatsApp controls.',
    ],
    stack: ['Web App', 'TypeScript', 'Bilingual (BN/EN)', 'Booking Form', 'WhatsApp Dispatch', 'Vercel'],
    architecture: {
      frontend: 'Responsive royal-blue/orange lead-gen UI with BN/EN switcher and trip calculator',
      backend: 'WhatsApp dispatch routing and structured trip enquiry submission',
      dataLayer: 'Fleet catalog, rental package tiers (Intercity, Airport, Hourly, Daily, Monthly), and travel guides',
      impact: 'Live 24/7 customer booking and corporate fleet lead pipeline in Dhaka',
    },
    visualTheme: 'bondhu',
    slides: [
      {
        title: 'Multi-Mode Trip Booking',
        caption: 'Car & Airport rentals with One Way, Round Trip, and Hourly WhatsApp dispatch.',
        metrics: [
          { label: 'Languages', value: 'BN / EN' },
          { label: 'Availability', value: '24/7 Uttara' },
          { label: 'Hosting', value: 'Vercel' },
        ],
      },
    ],
  },
  {
    id: 'madrasa-management',
    title: "Ramarbag Ta'mirul Quran Madrasa ERP",
    subtitle: 'BILINGUAL INSTITUTIONAL MANAGEMENT',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: true,
    liveUrl: 'https://ramarbagtamirulquranmadrasa.netlify.app/login',
    summary:
      'Full-stack bilingual (Bangla/English) Madrasa Office Management System powered by Angular 22, .NET 8 Clean Architecture, and SQL Server covering students, fees, Hifz, and exams.',
    contributions: [
      'Architected a .NET 8 Clean Architecture API (Domain, Application, Infrastructure, Api) with EF Core, ASP.NET Identity, 9 role permission sets, and SQL Server (MMS database).',
      'Built an Angular 22 + Tailwind CSS portal featuring full Bangla/English i18n, QR code verification, Ctrl+K quick search, and dynamic API endpoint configuration.',
      'Engineered modules for Student Admissions, Attendance, Fees, Class Routine, Hifz tracking, Exams & Befaq-style results, Hostel, Library, and Docker/Caddy backups.',
    ],
    stack: ['Angular 22', '.NET 8 Web API', 'SQL Server', 'EF Core', 'Transloco i18n', 'QR Code', 'Netlify'],
    architecture: {
      frontend: 'Angular 22 + Tailwind CSS with Bangla/English i18n, QR scanner, and dynamic API settings',
      backend: '.NET 8 Clean Architecture Web API with JWT, Identity, and 9 granular permission roles',
      dataLayer: 'Microsoft SQL Server (MMS schema) with EF Core migrations, views, and stored procedures',
      impact: 'Complete digital office suite tailored for Bangladesh madrasa administration',
    },
    visualTheme: 'madrasa',
    slides: [
      {
        title: 'Clean Architecture Madrasa Suite',
        caption: 'Angular 22 bilingual portal backed by .NET 8 Web API and SQL Server MMS database.',
        metrics: [
          { label: 'Frontend', value: 'Angular 22' },
          { label: 'Backend', value: '.NET 8 API' },
          { label: 'Roles', value: '9 RBAC Tiers' },
        ],
      },
    ],
  },
  {
    id: 'bd-garments-dhaka',
    title: 'BD Garments Dhaka — D2C & Wholesale',
    subtitle: 'FACTORY STOREFRONT & ADMIN PORTAL',
    category: 'Personal Projects',
    period: 'Personal · Live',
    featured: false,
    liveUrl: 'https://bdgarmentsdhaka.com/',
    summary:
      'Factory-direct Bengali cargo & jogger pants storefront and PIN-protected admin portal deployed at bdgarmentsdhaka.com using Google Sheets & Apps Script.',
    contributions: [
      'Built a fast Bengali storefront supporting live Retail (1-piece COD) vs. Wholesale pricing mode switching, size selection (28–36), and order cart drawer.',
      'Engineered a PIN-protected Bengali Admin Panel (admin.html) for product CRUD, stock management, Google Drive image uploads, and order tracking.',
      'Built a serverless Google Apps Script (Code.gs) backend syncing product inventory and Inside/Outside Dhaka COD orders directly to Google Sheets.',
    ],
    stack: ['HTML5 / JS', 'Tailwind CSS', 'Google Apps Script', 'Google Sheets DB', 'Google Drive', 'Custom Domain'],
    architecture: {
      frontend: 'Single-page Bengali D2C/Wholesale storefront + PIN-protected admin management panel',
      backend: 'Google Apps Script REST endpoint handling catalog CRUD, Drive uploads, and orders',
      dataLayer: 'Google Sheets relational tabs for inventory, pricing tiers, and COD order records',
      impact: 'Zero-server-cost factory storefront live on custom domain bdgarmentsdhaka.com',
    },
    visualTheme: 'bdgarments',
    slides: [
      {
        title: 'Retail & Wholesale Factory Store',
        caption: 'Live custom-domain ordering portal with Apps Script inventory & Drive image sync.',
        metrics: [
          { label: 'Domain', value: 'bdgarmentsdhaka.com' },
          { label: 'Modes', value: 'Retail + Bulk' },
          { label: 'Backend', value: 'Apps Script' },
        ],
      },
    ],
  },
];

export const WORKFLOW_PRINCIPLES = [
  {
    title: 'Clean Architecture & SOLID Core',
    description:
      'Separating domain entities, CQRS/MediatR handlers, and infrastructure repositories so enterprise APIs evolve cleanly without coupling.',
  },
  {
    title: 'Hybrid ORM & SQL Tuning',
    description:
      'Pairing Entity Framework Core for rapid domain modeling with Dapper, stored procedures, and index tuning for sub-second high-volume reporting.',
  },
  {
    title: 'Real-Time & Regulatory Precision',
    description:
      'Combining SignalR live updates, JWT/RBAC security, and strict financial audit trails across payment gateways, ERPs, and NBR VAT platforms.',
  },
];

export const TERMINAL_COMMANDS = [
  {
    cmd: 'dotnet new webapi -n Enterprise.CleanApi --framework net9.0',
    output: 'Scaffolded Clean Architecture + MediatR CQRS pipeline',
  },
  {
    cmd: 'sqlcmd -Q "EXEC dbo.sp_RebuildAttendanceIndexes"',
    output: 'Query plan optimized: batch execution reduced 2h → 2m (60×)',
  },
  {
    cmd: 'ng generate component portal/grant-workflow --standalone',
    output: 'Built Angular 19 + AG Grid SSR + SignalR live hub client',
  },
  {
    cmd: 'git tag -a v9.4.0-prod -m "Zero-downtime IIS release"',
    output: 'Deployed verified production build with JWT + RBAC',
  },
];

export const EDUCATION_AND_CREDENTIALS: EducationItem[] = [
  {
    badge: 'GRADUATED 2018 · EQF LEVEL 6',
    title: 'B.Sc. in Computer Science & Engineering',
    institution: 'National University',
    location: 'Dhaka, Bangladesh',
    period: '01/01/2015 – 31/12/2018',
    grade: 'Final Grade: 3.10 · Thesis: Image Steganography',
    website: 'https://www.nu.ac.bd/',
    details: [
      'Core CS: Data Structures & Algorithms, OOP, Discrete Mathematics, Computer Architecture, Operating Systems.',
      'Software & Systems: Software Engineering, System Analysis & Design, DBMS, Relational Database Design, SQL.',
      'Networking & Security: Computer Networks, Data Communications, Information System Security, Web Technologies.',
    ],
  },
  {
    badge: 'CERTIFICATION · 23/09/2019 · SEIP / BITM',
    title: 'Certificate in Web Application Development — .NET',
    institution: 'BASIS Institute of Technology & Management (BITM)',
    location: 'Supported by SEIP, Ministry of Finance, Govt. of Bangladesh',
    period: '19/05/2019 – 25/08/2019',
    grade: 'Cert No: 2/Dot Net/DHK-4/0036 · Reg No: 0400028291',
    details: [
      'Intensive 3-month full-time presential training covering C# OOP, HTML5/CSS3/JS, Microsoft SQL Server, ASP.NET Web Forms & MVC, and Agile SDLC.',
    ],
  },
  {
    badge: 'SECONDARY & HIGHER SECONDARY · CUMILLA',
    title: 'HSC (Science, 3.50) & SSC (Science, 4.19)',
    institution: 'Ajgora Hazi Altap Ali High School & College',
    location: 'Cumilla, Bangladesh',
    period: '2010 – 2014',
    grade: 'EQF Levels 3 & 4 · Science Concentration',
    website: 'https://ajgorahaasc.edu.bd/',
    details: [
      'Core subjects: Mathematics, Physics, Chemistry, Biology, English, Bengali.',
    ],
  },
];
