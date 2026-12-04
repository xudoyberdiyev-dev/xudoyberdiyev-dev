import { STACK } from "@/data/profile";
import { Reveal, SectionHeading } from "../Reveal";

export function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-32">
      <SectionHeading eyebrow="Technology" title="What I ship with." />

      <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {STACK.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.04} className="bg-card">
            <div className="h-full p-6">
              <h3 className="eyebrow">{group.category}</h3>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
