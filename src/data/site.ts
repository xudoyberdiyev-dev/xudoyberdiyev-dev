/**
 * SAYT SOZLAMALARI — shaxsiy ma'lumotlar shu yerda.
 *
 * Bo'sh qoldirilgan ("") havolalar saytda KO'RSATILMAYDI — soxta havoladan
 * ko'ra yo'q havola yaxshiroq. Development rejimida (npm run dev) sahifa
 * pastida nimalar to'ldirilmaganini ko'rsatuvchi eslatma chiqadi.
 */

export const SITE = {
  /** Ism-familiya, masalan "Azizbek Karimov" */
  fullName: "Azizbek Xudoyberdiyev",
  /** Qisqa ism (logo, nav) */
  shortName: "Azizbek",
  initials: "AX",
  role: "Full Stack Software Engineer",
  /** Bitta aniq gap — umumiy so'zlar emas, nimani qilishingiz */
  headline: "I build and ship production systems with Java, Spring Boot and React — ERP, logistics and SaaS for real businesses.",
  location: "Tashkent, Uzbekistan",
  timezone: "UTC+5",
  /** Yangi loyihalarga ochiqmisiz? */
  available: true,

  /**
   * Sayt domeni, oxirida "/" siz, masalan "https://xudoyberdiyev.dev".
   * Bo'sh bo'lsa canonical, og:image va sitemap qo'shilmaydi —
   * domen (yoki hosting bergan manzil) paydo bo'lgach shu yerga yozing.
   */
  url: "https://portfolio-production-bbe296b6.up.railway.app",

  /** Haqiqiy rasmingiz: faylni public/ ga qo'ying va yo'lini yozing, masalan "/photo.jpg" */
  photo: "",

  /** CV fayli: public/cv.pdf ga qo'ying va "/cv.pdf" deb yozing */
  cv: "/cv/Azizbek-Xudoyberdiyev-CV.pdf",

  email: "azizbekxudoyberdiyev4423@gmail.com",
  /** To'liq havolalar: "https://github.com/username" */
  github: "https://github.com/xudoyberdiyev-dev",
  linkedin: "",
  telegram: "https://t.me/zak1rivch",
};

export const NAV = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function socialLinks() {
  return [
    { label: "GitHub", href: SITE.github },
    { label: "LinkedIn", href: SITE.linkedin },
    { label: "Telegram", href: SITE.telegram },
    { label: "Email", href: SITE.email ? `mailto:${SITE.email}` : "" },
  ].filter((l) => l.href);
}

/** Development rejimida eslatma uchun: nimalar hali to'ldirilmagan */
export function missingSiteFields(): string[] {
  const missing: string[] = [];
  if (!SITE.fullName.includes(" ")) missing.push("To'liq ism-familiya (fullName)");
  if (!SITE.photo) missing.push("Haqiqiy rasm (photo)");
  if (!SITE.cv) missing.push("CV fayli (cv)");
  if (!SITE.url) missing.push("Domen yoki hosting manzili (url)");
  if (!SITE.email) missing.push("Email");
  if (!SITE.github) missing.push("GitHub");
  if (!SITE.linkedin) missing.push("LinkedIn");
  if (!SITE.telegram) missing.push("Telegram");
  return missing;
}
