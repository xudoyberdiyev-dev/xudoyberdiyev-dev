/**
 * TAJRIBA, STACK va FIKRLAR.
 */

export type Job = {
  period: string;
  role: string;
  /** Kompaniya nomi yoki "Freelance". Bo'sh bo'lsa "TODO" deb ko'rinadi (faqat dev'da). */
  company: string;
  body: string;
  meta: string[];
};

/**
 * Ish boshlagan oy ("YYYY-MM"). Hero'dagi "N+ years of experience"
 * shundan avtomatik hisoblanadi.
 */
export const CAREER_START = "2023-11";

export function yearsOfExperience(now = new Date()) {
  const [y, m] = CAREER_START.split("-").map(Number);
  const months =
    (now.getFullYear() - (y ?? now.getFullYear())) * 12 +
    (now.getMonth() + 1 - (m ?? 1));
  return Math.floor(months / 12);
}

export const EXPERIENCE: Job[] = [
  {
    period: "May 2026 — Present",
    role: "Sole Software Engineer",
    company: "Shahrisabz Farm",
    body: "The company's only developer: I design, build and run its internal systems end to end — a pharmaceutical wholesale ERP, market share analytics, a Telegram attendance bot and a deadline tracker for projects.",
    meta: ["ERP", "Analytics", "Attendance"],
  },
  {
    period: "Jan 2026 — Present",
    role: "Freelance Software Engineer",
    company: "Freelance · Remote",
    body: "Client projects from the first conversation to production: Face ID attendance and payroll for factories (300+ employees), a 12-role warehouse order flow for a pharmaceutical distributor, and a warehouse system with a mobile debt book for a wholesaler.",
    meta: ["Face ID", "Payroll", "Logistics", "Mobile"],
  },
  {
    period: "Apr 2025 — Dec 2025",
    role: "Software Engineer",
    company: "iPro · IT & marketing agency",
    body: "Full stack developer in the agency's team: built and shipped 4 client projects, frontend and backend. Project names are under NDA.",
    meta: ["4 client projects"],
  },
  {
    period: "Nov 2023 — Feb 2025",
    role: "Full Stack Instructor",
    company: "Revolution Academy",
    body: "Taught full stack development to 35+ students in 3 groups — from fundamentals to complete projects. Reviewed student code and guided them through their first real applications.",
    meta: ["35+ students", "3 groups"],
  },
];

/**
 * Faqat loyihalaringizda haqiqatan ishlatgan texnologiyalar.
 * 46 ta emas — 12–16 ta. Kam, lekin ishonchli.
 */
export const STACK: { category: string; items: string[] }[] = [
  {
    category: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA / Hibernate",
      "Node.js",
    ],
  },
  { category: "Data", items: ["PostgreSQL", "Redis"] },
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Mobile", items: ["React Native", "Expo"] },
  { category: "Delivery", items: ["Docker", "CI/CD", "Git", "AI-assisted development"] },
];

export type Testimonial = {
  quote: string;
  /** Haqiqiy ism */
  name: string;
  /** Lavozim */
  role: string;
  /** Kompaniya */
  company: string;
  /** Ixtiyoriy: LinkedIn havolasi — ishonchni oshiradi */
  link?: string;
};

/**
 * Faqat HAQIQIY fikrlar: ism, lavozim, kompaniya bilan.
 * Ro'yxat bo'sh bo'lsa bo'lim saytda umuman ko'rinmaydi.
 */
export const TESTIMONIALS: Testimonial[] = [];
