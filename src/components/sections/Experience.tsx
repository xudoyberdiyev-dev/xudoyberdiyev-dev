import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EXPERIENCE } from "@/data/profile";
import { Reveal, SectionHeading } from "../Reveal";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-32"
    >
      <SectionHeading eyebrow="Experience" title="Where I've worked." />

      <div ref={ref} className="relative mt-16 pl-8 md:pl-14">
        <div className="absolute top-0 bottom-0 left-1 w-px bg-border md:left-3">
          <motion.div
            className="h-full w-px bg-gradient-to-b from-accent to-accent-2"
            style={{ scaleY, originY: 0 }}
          />
        </div>

        {EXPERIENCE.map((item, i) => (
          <Reveal key={item.role + item.period} delay={i * 0.05}>
            <div className="relative pb-14">
              <span className="absolute top-2 -left-8 h-2 w-2 rounded-full bg-accent md:-left-[2.85rem]" />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                  {item.period}
                </span>
                {item.company ? (
                  <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                    {item.company}
                  </span>
                ) : import.meta.env.DEV ? (
                  <span className="font-mono text-[11px] tracking-[0.18em] text-amber-400 uppercase">
                    TODO: company
                  </span>
                ) : null}
              </div>
              <h3 className="display mt-3 text-2xl md:text-3xl">{item.role}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-secondary md:text-base">
                {item.body}
              </p>
              {item.meta.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.meta.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
