import { motion } from "motion/react";
import { Reveal, WordReveal } from "../Reveal";

const LAYERS = [
  { label: "Client", detail: "React · React Native" },
  { label: "API Gateway", detail: "Contracts · Rate limits" },
  { label: "Services", detail: "Spring Boot · Node.js" },
  { label: "Database", detail: "PostgreSQL · Redis" },
  { label: "Cloud", detail: "Docker · CI/CD" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-32"
    >
      <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <p className="eyebrow">About</p>
          </Reveal>
          <h2 className="display mt-6 text-[clamp(2.4rem,6vw,4.6rem)]">
            <WordReveal text="I don't just write code." />
            <br />
            <span className="text-secondary">
              <WordReveal text="I design systems." delay={0.1} />
            </span>
          </h2>

          <div className="mt-12 hidden lg:block">
            <ArchitectureFlow />
          </div>
        </div>

        <div className="space-y-6 text-base leading-relaxed text-secondary lg:pt-24">
          {/* TODO: bu matnni o'zingiz haqingizda, o'z so'zlaringiz bilan qayta yozing: qayerdan boshlagansiz, qanday mijozlar bilan ishlaysiz, nima yoqadi. Umumiy gaplar emas. */}
          {[
            "I work on the parts of software that decide whether a product survives its second year: the domain model, the service boundaries, the data layer and the deployment path around them.",
            "I use AI tools as a working instrument, not a shortcut: they help me get into hard problems faster, explore design options, write and review code, and track down the cause of bugs. Every decision is still mine — I understand and verify what ships.",
            "On the backend that means Java and Spring Boot services organised around clean architecture, explicit authorization, and a PostgreSQL schema designed for the queries the business actually runs. On the frontend it means React interfaces that stay fast when the table has ten thousand rows.",
            "API design, caching strategy, performance profiling and security modelling are not separate phases of my work — they are how the system gets specified in the first place.",
            "And every technical decision is measured against the product it serves: what the operation needs, what it will need at ten times the volume, and what it costs to run.",
          ].map((p, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <p>{p}</p>
            </Reveal>
          ))}

          <div className="mt-10 lg:hidden">
            <ArchitectureFlow />
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchitectureFlow() {
  return (
    <div className="relative rounded-3xl border border-border bg-card/60 p-6">
      <p className="eyebrow mb-6">System topology</p>
      <div className="space-y-0">
        {LAYERS.map((layer, i) => (
          <div key={layer.label}>
            <motion.div
              className="flex items-center justify-between rounded-2xl border border-border bg-elevated px-4 py-3.5"
              initial={{ opacity: 0, x: -14, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: i * 0.15,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="text-sm font-medium">{layer.label}</span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                {layer.detail}
              </span>
            </motion.div>
            {i < LAYERS.length - 1 ? (
              <div className="ml-6 h-6 w-px overflow-hidden bg-border">
                <motion.span
                  className="block h-full w-px bg-gradient-to-b from-accent to-accent-2"
                  initial={{ scaleY: 0, originY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.1 + i * 0.15, duration: 0.4 }}
                />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
