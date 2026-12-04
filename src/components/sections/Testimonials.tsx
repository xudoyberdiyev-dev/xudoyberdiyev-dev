import { TESTIMONIALS } from "@/data/profile";
import { Reveal, SectionHeading } from "../Reveal";

/** Faqat haqiqiy fikrlar bo'lsa ko'rinadi (src/data/profile.ts). */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-20 md:py-32">
      <SectionHeading eyebrow="Testimonials" title="What clients say." />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.06}>
            <figure className="surface h-full p-8">
              <span className="block font-serif text-5xl leading-none text-accent/60">&ldquo;</span>
              <blockquote className="mt-4 text-base leading-relaxed text-secondary">{t.quote}</blockquote>
              <figcaption className="mt-8 border-t border-border pt-4">
                {t.link ? (
                  <a href={t.link} target="_blank" rel="noreferrer noopener" className="text-sm font-medium hover:underline">
                    {t.name}
                  </a>
                ) : (
                  <p className="text-sm font-medium">{t.name}</p>
                )}
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  {t.role}, {t.company}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
