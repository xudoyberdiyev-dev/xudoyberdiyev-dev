/**
 * LOYIHALAR — 9 ta production + 2 ta ishlab chiqilmoqda.
 *
 * Har bir loyihani to'ldirgach `draft: true` ni o'chiring.
 *   - draft: true  → faqat `npm run dev` da "DRAFT" belgisi bilan ko'rinadi,
 *                     production build'da (saytda) KO'RINMAYDI.
 *   - featured: true → bosh sahifada katta kartochka (4–6 tasini tanlang),
 *                      qolganlari ixcham ro'yxatda chiqadi.
 *
 * Skrinshotlar: public/images/projects/<id>/ papkasiga qo'ying va `images` ga
 * yo'lini yozing, masalan ["/images/projects/erp/1.jpg", "/images/projects/erp/2.jpg"].
 * Birinchi rasm — muqova. Maxfiy ma'lumotlarni (ism, telefon, summa) blur qiling.
 *
 * Raqamlar (metrics) — eng muhim qism. "Matrix-based" emas, "12 ta filial",
 * "kuniga 3 000 buyurtma", "hisobot 2 kundan 10 daqiqaga tushdi" kabi.
 */

export type ProjectStatus = "production" | "in-development";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  featured: boolean;
  draft?: boolean;

  /** Mijoz nomi yoki tavsifi: "Toshkentdagi distribyutor kompaniya, 5 filial" */
  client: string;
  /** Sizning rolingiz: "Solo full stack developer" / "Backend lead, team of 4" */
  role: string;
  /** "2024-03" formatda; tugamagan bo'lsa end ni yozmang. Noma'lum bo'lsa yozmang — saytda ko'rinmaydi. */
  period?: { start: string; end?: string };

  categories: string[];
  stack: string[];

  overview: string;
  problem: string;
  solution: string;
  /** Eng qiyin texnik muammo va uni qanday yechganingiz. Bo'sh ("") bo'lsa ko'rinmaydi. */
  challenge: string;
  results: string;

  features: string[];
  metrics: { label: string; value: string }[];
  links: {
    live?: string;
    github?: string;
    appStore?: string;
    playMarket?: string;
  };
  images: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "pharma-erp",
    title: "100+ — ERP for Pharmaceutical Wholesale",
    tagline:
      "From order to delivery in one system: sales, warehouse, product marking, money and reports — plus a mobile app for drivers.",
    status: "production",
    featured: true,
    client: "Pharmaceutical wholesale distributor, Uzbekistan",
    role: "Full Stack Developer",
    categories: ["ERP", "Pharma", "Mobile"],
    stack: [
      "Java 25",
      "Spring Boot 4",
      "PostgreSQL",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "React Native (Expo)",
    ],
    overview:
      "An ERP built for the specifics of pharmaceutical wholesale: medicines with expiry dates and batches, mandatory product marking codes, customer credit limits, multiple branches and drivers who collect payment on the road. A web system covers the office; a mobile app covers the route.",
    problem:
      "Pharma wholesale combines strict rules with a fast pace: every batch has an expiry date, quarantined stock must never be sold, each package carries a marking code, and customers buy on credit within limits. Directors need to see sales, receivables and payables across branches without waiting for manual reports.",
    solution:
      "A Spring Boot backend with PostgreSQL and a Next.js web app for 10 roles — director, operator, warehouse, picker, marking, driver, accountant and more. Orders move through explicit stages with timestamps and an owner at each step; credit limits are checked automatically. Stock is tracked by product, batch and zone, and sales follow FEFO. A React Native app gives drivers one card per stop — navigation, call, amount to collect, photo and signature — and keeps working offline.",
    challenge: "",
    results: "",
    features: [
      "Director dashboard: sales, receivables, payables and expenses by branch",
      '"Needs attention" block for overdue debts and expiring batches',
      "Order flow from draft to delivery with stage timestamps and owners",
      "Automatic customer credit and limit checks",
      "Stock by product, batch and zone; expiry and quarantine control; FEFO",
      "Product marking codes (Asl Belgisi): aggregation and reserve codes",
      "Receivables aging, limit usage and per-customer reconciliation acts",
      "Driver app: next stop, navigation, call, cash collection, photo and signature",
      "Offline mode for drivers with a sync queue; login once, then a 4-digit PIN",
      "3 languages: Uzbek (Latin, Cyrillic) and Russian; light and dark themes",
      "Multi-branch: sales and debts tracked per branch",
    ],
    metrics: [
      { value: "10", label: "User roles" },
      { value: "2", label: "Apps: web + mobile" },
      { value: "3", label: "Languages" },
      { value: "Offline", label: "Driver app" },
    ],
    links: {},
    images: [
      "/images/projects/pharma-erp/01-cover.webp",
      "/images/projects/pharma-erp/02-dashboard.webp",
      "/images/projects/pharma-erp/03-orders.webp",
      "/images/projects/pharma-erp/04-order-card.webp",
      "/images/projects/pharma-erp/05-stock.webp",
      "/images/projects/pharma-erp/06-receivables.webp",
      "/images/projects/pharma-erp/07-driver-route.webp",
      "/images/projects/pharma-erp/08-driver-pin.webp",
      "/images/projects/pharma-erp/09-login.webp",
      "/images/projects/pharma-erp/10-features.webp",
    ],
  },
  {
    id: "factory-hr",
    title: "Factory HR — Face ID Attendance & Payroll",
    tagline:
      "HR and payroll for a 300+ employee factory: Face ID attendance from Hikvision terminals, shifts, leave, wages, advances and debts.",
    status: "production",
    featured: true,
    client: "Manufacturing plant, Uzbekistan (300+ employees)",
    role: "Full Stack Developer",
    categories: ["HR", "Payroll", "IoT"],
    stack: [
      "Java 21",
      "Spring Boot 4",
      "PostgreSQL",
      "Flyway",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "SQLite",
      "Docker",
    ],
    overview:
      "A factory HR platform built from three deployables: a central Spring Boot backend, an on-site Local Agent that bridges two Hikvision Face ID terminals (entry and exit), and two React admin panels — one for attendance and HR, one for payroll. The system is deployed on Railway and Vercel.",
    problem:
      "A plant with 300+ workers on day and night shifts needs to know who came, who was late and who left early — without paper timesheets. Pay depends on the worker type (daily, monthly or piece-rate), advances and debts must stay exact, and the factory-floor network is not always reliable.",
    solution:
      "Terminals push check-ins to the backend directly or through the Local Agent, which queues events in SQLite and resends them when the network returns, using an idempotent event key so nothing is counted twice. A modular monolith — attendance, shifts, leave, replacements, payroll, debt, reports, audit, Telegram and more — is guarded by ArchUnit module-boundary tests. Payroll is an append-only ledger: PostgreSQL triggers reject UPDATE and DELETE, corrections are reversals, and overpayment is refused unless explicitly confirmed.",
    challenge:
      "Making money and attendance data impossible to corrupt. Every payroll action is one immutable ledger row, every change is audited, and the database itself refuses edits. Load-tested with k6 on a 3-year dataset (459,000 attendance events): terminal bursts of 50 events per second were handled at 22.6 ms p95 with zero errors. The same test exposed slow read queries on large data, which are documented as known performance debt.",
    results: "",
    features: [
      "Face ID attendance from Hikvision entry and exit terminals",
      "Offline-first Local Agent with an SQLite queue and idempotent events",
      "Day and night shifts, including shifts that cross midnight",
      "Real-time dashboard: present, absent, late, left early — per shift",
      "Leave requests, replacements and bulk shift overrides",
      "Payroll for daily, monthly and piece-rate workers",
      "Advances, payments, debts, debt forgiveness and reversals",
      "Append-only payroll ledger protected by database triggers",
      "Reports with export, full audit log of every action",
      "Daily attendance report to Telegram",
      "No biometric data stored centrally — face data stays on the terminals",
    ],
    metrics: [
      { value: "300+", label: "Employees" },
      { value: "16", label: "Backend modules" },
      { value: "380+", label: "Automated tests" },
      { value: "22.6 ms", label: "p95 at 50 events/s" },
    ],
    links: {},
    images: [
      "/images/projects/factory-hr/01-cover.webp",
      "/images/projects/factory-hr/02-dashboard.webp",
      "/images/projects/factory-hr/03-attendance.webp",
      "/images/projects/factory-hr/04-employees.webp",
      "/images/projects/factory-hr/05-employee-profile.webp",
      "/images/projects/factory-hr/06-schedules.webp",
      "/images/projects/factory-hr/07-reports.webp",
      "/images/projects/factory-hr/08-payroll-home.webp",
      "/images/projects/factory-hr/09-payroll.webp",
      "/images/projects/factory-hr/10-employee-ledger.webp",
      "/images/projects/factory-hr/11-piece-rate.webp",
      "/images/projects/factory-hr/12-payments.webp",
      "/images/projects/factory-hr/13-login.webp",
    ],
  },
  {
    id: "telegram-attendance",
    title: "Davomat — Telegram Attendance Bot",
    tagline:
      "Employees check in and out through a Telegram bot by sending their location; managers see everything live in a web admin panel.",
    status: "production",
    featured: true,
    client: "Multi-branch company, Uzbekistan",
    role: "Full Stack Developer",
    categories: ["Attendance", "Telegram bot", "Geolocation"],
    stack: [
      "Node.js",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "grammY",
      "React 18",
      "Tailwind CSS",
      "Recharts",
      "Zod",
    ],
    overview:
      "An attendance system with no hardware: the employee's phone is the terminal. A Telegram bot built with grammY handles check-in, check-out, temporary leave and early-leave requests; an Express + Prisma backend is the single source of truth; a React admin panel gives HR a live view of every office.",
    problem:
      "Companies with several branches need reliable attendance without buying biometric terminals for every location — and without employees marking themselves present from home.",
    solution:
      "The bot asks for a location; the backend checks it against the radius of the employee's assigned office and records the check-in, calculating lateness from that office's own working hours and grace period. The bot never touches the database — it only calls protected /api/bot endpoints, so the bot and the admin panel always see the same data. Scheduled jobs send start-of-day and end-of-day reminders, mark absences automatically at night, escalate early-leave requests that stay unanswered and post daily and weekly reports to a Telegram group.",
    challenge:
      "Location spoofing. A location sent through Telegram can be forwarded, stale or faked, so every check-in gets a trust level: live locations with realistic GPS accuracy are trusted, static ones are marked medium, and impossible accuracy values are flagged low for HR to review — instead of silently accepted.",
    results: "",
    features: [
      "Check-in and check-out by location, validated against the office radius",
      "Location trust levels (high / medium / low) against spoofing",
      "Multiple offices, each with its own hours, working days and grace period",
      "Temporary leave during the day: work task or personal",
      "Early-leave requests with approval flow and automatic escalation",
      "Leave calendar with approval statuses",
      "Automatic reminders at the start and end of the workday",
      "Automatic absence marking every night",
      "Daily and weekly reports to a Telegram group",
      "Reports with charts and Excel export",
      "Roles: super admin, admin and HR; activity log of every change",
    ],
    metrics: [
      { value: "3", label: "Apps: bot, API, admin" },
      { value: "0", label: "Hardware needed" },
      { value: "175", label: "Automated tests" },
      { value: "5", label: "Scheduled jobs" },
    ],
    links: {},
    images: [
      "/images/projects/telegram-attendance/01-cover.webp",
      "/images/projects/telegram-attendance/02-dashboard.webp",
      "/images/projects/telegram-attendance/03-attendance.webp",
      "/images/projects/telegram-attendance/04-employees.webp",
      "/images/projects/telegram-attendance/05-employee-profile.webp",
      "/images/projects/telegram-attendance/06-offices.webp",
      "/images/projects/telegram-attendance/07-approvals.webp",
      "/images/projects/telegram-attendance/08-leave-calendar.webp",
      "/images/projects/telegram-attendance/09-reports.webp",
      "/images/projects/telegram-attendance/10-history.webp",
      "/images/projects/telegram-attendance/11-notifications.webp",
      "/images/projects/telegram-attendance/12-login.webp",
    ],
  },
  {
    id: "shoe-erp",
    title: "Mini ERP — Shoe Wholesale",
    tagline:
      "Stock, orders, customers and debts for a shoe wholesaler in a web admin panel — plus a mobile debt book for collecting payments.",
    status: "production",
    featured: true,
    client: "Shoe wholesale business, Uzbekistan",
    role: "Full Stack Developer",
    categories: ["ERP", "Wholesale", "Mobile"],
    stack: [
      "Node.js",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Joi",
      "React",
      "ApexCharts",
      "React Native",
      "Expo",
      "TanStack Query",
      "Zustand",
    ],
    overview:
      "Three repositories, one product: an Express + Prisma API, a React admin panel for the office and a React Native (Expo) app that works as a pocket debt book. The API runs on Railway, the admin panel on Vercel.",
    problem:
      "A shoe wholesaler sells to retail shops and to individual buyers, often on credit. Stock by season and size, who owes what and which payments came in were tracked in notebooks — so debts slipped and stock numbers drifted.",
    solution:
      "Products are tracked by season (winter, summer, spring, autumn) and size range, with every stock movement recorded as an IN or OUT transaction. Orders go to a customer or a shop; anything unpaid becomes a debt that shrinks with each payment. The admin panel shows sales, paid amounts and remaining debt over 1, 3, 6 or 12 months. The mobile app keeps its own debt book — customers, debts with due dates, payments by cash, card or transfer — and highlights overdue debts first.",
    challenge:
      "Never selling stock that is not there. An order is created inside one database transaction, and stock is decreased with a conditional atomic update (only if enough remains), so two admins placing orders at the same moment cannot push stock below zero. Quantities are validated so a negative number cannot quietly increase stock instead.",
    results: "",
    features: [
      "Products by season and size range, with stock levels",
      "Stock movements: incoming, sold to customers, sold to shops",
      "Orders for customers and shops; partial payment creates a debt",
      "Debt payments that reduce the remaining balance",
      "Customer profile: orders, debts and payment progress",
      "Dashboard and reports for 1, 3, 6 and 12 months with charts",
      "Mobile debt book: customers, debts with due dates, overdue first",
      "Payments by cash, card or transfer from the phone",
      "Mobile login once, then a PIN stored in secure storage",
      "Roles: super admin and admin; activity log and backups",
      "JWT with refresh tokens and a login rate limiter",
    ],
    metrics: [
      { value: "3", label: "Apps: API, web, mobile" },
      { value: "14", label: "Database tables" },
      { value: "4", label: "Payment methods" },
      { value: "0", label: "Negative stock possible" },
    ],
    links: {},
    images: [
      "/images/projects/shoe-erp/01-cover.webp",
      "/images/projects/shoe-erp/02-dashboard.webp",
      "/images/projects/shoe-erp/03-orders.webp",
      "/images/projects/shoe-erp/04-products.webp",
      "/images/projects/shoe-erp/05-clients.webp",
      "/images/projects/shoe-erp/06-client-profile.webp",
      "/images/projects/shoe-erp/07-reports.webp",
      "/images/projects/shoe-erp/08-mobile-debts.webp",
      "/images/projects/shoe-erp/09-mobile-clients.webp",
      "/images/projects/shoe-erp/10-shops.webp",
      "/images/projects/shoe-erp/11-settings.webp",
      "/images/projects/shoe-erp/12-login.webp",
    ],
  },

  {
    id: "market-iq",
    title: "MarketIQ — Market Share Analytics",
    tagline:
      "B2B analytics for a pharmaceutical distributor: tracks what every client buys from every supplier and shows the company's real share of the market.",
    status: "production",
    featured: false,
    client: "Pharmaceutical distributor, Uzbekistan",
    role: "Full Stack Developer",
    categories: ["Analytics", "B2B", "Pharma"],
    stack: [
      "Node.js",
      "TypeScript",
      "Fastify",
      "Drizzle ORM",
      "PostgreSQL",
      "Zod",
      "JWT",
      "Argon2",
      "React 19",
      "TanStack Start",
      "TanStack Query",
      "Tailwind CSS",
      "Recharts",
      "Vitest",
    ],
    overview:
      "A TypeScript monorepo: a Fastify + Drizzle API on PostgreSQL and a TanStack Start (React 19, SSR) web app. Every purchase made by hospitals, clinics and pharmacy chains is recorded with its supplier, platform and items, and the system turns that into market share by client, region, platform and product category.",
    problem:
      "A distributor competes with a dozen other suppliers for the same hospitals and pharmacies. Sales numbers alone could not answer the questions that matter: what share of each client's purchases is ours, how our share changes month to month, in which regions and order channels we are weak, and which tenders we are winning or losing.",
    solution:
      "Three formulas sit at the core. Client level: our share of one client's total purchases. Market level: each supplier's share of all purchases. Platform level: our share inside each order channel (DXMAP, Telegram, web, offline). On top of that: regions and districts, client branches, a product catalogue with categories, tenders with in-process / won / lost status and a lost reason, Excel exports, a commercial offer generated as a Word document, file attachments on purchases and an activity log of who changed what.",
    challenge:
      "Keeping analytics fast as years of purchases pile up. Finished months are pre-aggregated into snapshot and stats tables by a scheduled job, and only the current month is calculated live, so the market impact page reads small tables instead of the whole purchase history. A load test on 15,000 purchases showed client and supplier lists slowing down 7–13x; after the rollup tables the median response dropped from 231 ms to 19 ms. Purchases are written in one transaction with totals recalculated on the server, and database check constraints keep tender records consistent.",
    results: "",
    features: [
      "Market impact: our share over 1, 3, 6, 12 months or a custom range",
      "Share by client, supplier, region, platform and product category",
      "Clients with branches, regions and districts of Uzbekistan",
      "Purchases with items, purchase / sale / market prices",
      "Tenders: in process, won or lost with a reason, deadline reminders",
      "Reports by purchases, suppliers, clients, sale number and category",
      "Excel export and a Word commercial offer from a purchase",
      "File attachments (images, PDF) on purchases",
      "Roles: super admin, admin, manager, viewer; activity log",
      "Hourly job that refreshes snapshot and stats tables",
      "226 automated API tests on a real PostgreSQL database",
    ],
    metrics: [
      { value: "226", label: "API tests" },
      { value: "12×", label: "Faster lists after rollups" },
      { value: "3", label: "Share formulas" },
      { value: "4", label: "User roles" },
    ],
    links: {},
    images: [
      "/images/projects/market-iq/01-cover.webp",
      "/images/projects/market-iq/02-dashboard.webp",
      "/images/projects/market-iq/03-market-impact.webp",
      "/images/projects/market-iq/04-regional-impact.webp",
      "/images/projects/market-iq/05-categories.webp",
      "/images/projects/market-iq/06-clients.webp",
      "/images/projects/market-iq/07-client-profile.webp",
      "/images/projects/market-iq/08-suppliers.webp",
      "/images/projects/market-iq/09-purchases.webp",
      "/images/projects/market-iq/10-purchase-detail.webp",
      "/images/projects/market-iq/11-tenders.webp",
      "/images/projects/market-iq/12-reports.webp",
      "/images/projects/market-iq/13-activity-log.webp",
    ],
  },

  {
    id: "pharmacy-erp",
    title: "Pharmacy ERP — Warehouse Order Flow",
    tagline:
      "Order flow for a pharmaceutical distributor: every order moves from picking to marking, checking, dispatch, delivery and accounting, with a timer and an owner at each step.",
    status: "production",
    featured: false,
    client: "Pharmaceutical distributor, Uzbekistan (freelance)",
    role: "Full Stack Developer",
    categories: ["ERP", "Logistics", "Pharma"],
    stack: [
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Socket.io",
      "JWT",
      "React 19",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "Recharts",
      "Leaflet",
    ],
    overview:
      "An Express + Prisma API on PostgreSQL and a React 19 web app with a separate workspace for each of 12 roles: operator, picker, marker, checker, document clerk, driver, two accountants, admin, super admin and system owner. The API runs on Railway.",
    problem:
      "In a pharmaceutical warehouse an order passes through many hands before it reaches a pharmacy. Without one system nobody could see where an order was stuck, who was late, which mistakes came from which step, and which delivered orders accounting had not confirmed yet.",
    solution:
      "The operator creates an order with its product Excel. Pickers, markers and checkers take orders from a shared queue; each stage has its own deadline and a live countdown. A later stage can send an order back or raise a complaint (etiroz), which gives the responsible worker penalty points. The document clerk assigns a driver and vehicle and issues the dispatch document; the driver's phone sends GPS points while the order is on the road. Delivered orders go through two accounting confirmations. Admins see real-time monitoring, lateness alerts, sales by region and an employee performance board.",
    challenge:
      "Two workers must never take the same order. Accepting an order is a single conditional update (only if it is still in that stage and has no owner), so when two markers press the button at the same moment only one wins and the other gets a clear 409. A background job checks deadlines every minute and sends lateness alerts to Telegram, and real-time status changes reach every screen through Socket.io.",
    results: "",
    features: [
      "12 roles, each with its own workspace and menu",
      "Order pipeline: picking, marking, checking, dispatch, delivery",
      "Per-stage deadlines with live countdown timers",
      "Shared queues with race-free order claiming",
      "Returns and complaints between stages, with penalty points",
      "Dispatch documents, drivers and vehicles",
      "Driver mobile web app with live GPS tracking",
      "Two-step accounting confirmation of delivered orders",
      "Real-time monitoring, lateness alerts and activity log",
      "Sales by region and employee performance analytics",
      "QR code login for warehouse staff; Telegram notifications",
    ],
    metrics: [
      { value: "12", label: "User roles" },
      { value: "7", label: "Order stages" },
      { value: "137", label: "API endpoints" },
      { value: "Live", label: "GPS and status updates" },
    ],
    links: {},
    images: [
      "/images/projects/pharmacy-erp/01-cover.webp",
      "/images/projects/pharmacy-erp/02-monitoring.webp",
      "/images/projects/pharmacy-erp/03-statistics.webp",
      "/images/projects/pharmacy-erp/04-picker-timer.webp",
      "/images/projects/pharmacy-erp/05-marking.webp",
      "/images/projects/pharmacy-erp/06-checking.webp",
      "/images/projects/pharmacy-erp/07-dispatch.webp",
      "/images/projects/pharmacy-erp/08-driver-app.webp",
      "/images/projects/pharmacy-erp/09-orders.webp",
      "/images/projects/pharmacy-erp/10-sales.webp",
      "/images/projects/pharmacy-erp/11-performance.webp",
      "/images/projects/pharmacy-erp/12-lateness-alerts.webp",
      "/images/projects/pharmacy-erp/13-accounting.webp",
    ],
  },

  // ─── Quyidagi 5 ta — bo'sh shablon. O'z loyihalaringiz bilan to'ldiring. ───
  ...[7, 8, 9].map((n): Project => ({
    id: `project-${n}`,
    title: `Project ${String(n).padStart(2, "0")} — TODO`,
    tagline: "TODO: one sentence — what it does and for whom.",
    status: "production",
    featured: false,
    draft: true,
    client: "TODO",
    role: "TODO",
    period: { start: "2025-01" },
    categories: ["TODO"],
    stack: ["TODO"],
    overview: "TODO",
    problem: "TODO",
    solution: "TODO",
    challenge: "TODO",
    results: "TODO",
    features: [],
    metrics: [],
    links: {},
    images: [],
  })),
  ...[10, 11].map((n): Project => ({
    id: `project-${n}`,
    title: `Project ${n} — TODO`,
    tagline: "TODO: one sentence — what it will do and for whom.",
    status: "in-development",
    featured: false,
    draft: true,
    client: "TODO",
    role: "TODO",
    period: { start: "2026-06" },
    categories: ["TODO"],
    stack: ["TODO"],
    overview: "TODO",
    problem: "TODO",
    solution: "TODO",
    challenge: "TODO: what is the hardest part you are solving right now?",
    results:
      "TODO: current stage — e.g. 'MVP in pilot with 2 clients, launch planned for Q1 2027'.",
    features: [],
    metrics: [],
    links: {},
    images: [],
  })),
];

/** Saytda ko'rinadigan loyihalar: production'da draft'lar yashiriladi */
export const VISIBLE_PROJECTS = PROJECTS.filter(
  (p) =>
    import.meta.env.DEV ||
    import.meta.env["VITE_SHOW_DRAFTS"] === "true" ||
    !p.draft,
);

export function getProject(id: string) {
  return VISIBLE_PROJECTS.find((p) => p.id === id);
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  production: "In production",
  "in-development": "In development",
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function fmtMonth(ym: string) {
  const [y, m] = ym.split("-");
  const mi = Number(m) - 1;
  return MONTHS[mi] ? `${MONTHS[mi]} ${y}` : ym;
}

export function formatPeriod(p: Project["period"]) {
  if (!p) return "";
  return `${fmtMonth(p.start)} — ${p.end ? fmtMonth(p.end) : "Present"}`;
}
