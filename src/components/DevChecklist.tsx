import { useState } from "react";
import { missingSiteFields } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCE, TESTIMONIALS } from "@/data/profile";

/**
 * Faqat `npm run dev` da ko'rinadi: saytni "haqiqiy" qilish uchun
 * nimalar hali to'ldirilmaganini ko'rsatadi. Production'ga chiqmaydi.
 */
export function DevChecklist() {
  const [open, setOpen] = useState(false);

  const items = [
    ...missingSiteFields().map((f) => `src/data/site.ts → ${f}`),
    ...PROJECTS.filter((p) => p.draft).map((p) => `src/data/projects.ts → "${p.title}" (draft)`),
    ...PROJECTS.filter((p) => !p.draft && p.images.length === 0).map(
      (p) => `"${p.title}" → skrinshot yo'q`,
    ),
    ...PROJECTS.filter((p) => !p.draft && p.metrics.length === 0).map(
      (p) => `"${p.title}" → raqamlar (metrics) yo'q`,
    ),
    ...EXPERIENCE.filter((j) => !j.company).map((j) => `src/data/profile.ts → "${j.role}" kompaniya nomi`),
    ...(TESTIMONIALS.length === 0 ? ["src/data/profile.ts → haqiqiy fikrlar (ixtiyoriy)"] : []),
  ];

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[90] max-w-sm rounded-2xl border border-amber-500/40 bg-black/90 p-4 text-xs text-amber-100 shadow-2xl backdrop-blur">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 font-mono tracking-wider text-amber-300 uppercase"
      >
        <span>To'ldirish kerak: {items.length}</span>
        <span>{open ? "–" : "+"}</span>
      </button>
      {open ? (
        <ul className="mt-3 max-h-64 list-disc space-y-1 overflow-y-auto pl-4">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-[10px] text-amber-100/60">Faqat dev rejimida ko'rinadi.</p>
    </div>
  );
}
