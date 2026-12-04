import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, FileText } from "lucide-react";
import { Magnetic } from "../Magnetic";
import { WordReveal } from "../Reveal";
import { SITE } from "@/data/site";
import { VISIBLE_PROJECTS } from "@/data/projects";
import { yearsOfExperience } from "@/data/profile";

const META = ["JAVA", "SPRING BOOT", "REACT", "POSTGRESQL"];

function Portrait() {
  if (SITE.photo) {
    return (
      <img
        src={SITE.photo}
        alt={`Portrait of ${SITE.fullName}`}
        className="aspect-[4/5] w-full object-cover"
        loading="eager"
        width={640}
        height={800}
      />
    );
  }
  // Haqiqiy rasm qo'shilguncha — monogram (AI rasm o'rniga).
  return (
    <div className="grid aspect-[4/5] w-full place-items-center bg-elevated">
      <span className="display grad-text text-[7rem]">{SITE.initials}</span>
    </div>
  );
}

function HeroBackground() {
  const { scrollY } = useScroll();
  const gridY = useTransform(scrollY, [0, 900], [0, 140]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden noise">
      <motion.div className="grid-bg absolute inset-[-20%]" style={{ y: gridY, opacity: 0.9 }} />
      <div
        className="absolute top-[-30%] left-1/2 h-[80vh] w-[110vw] -translate-x-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 70%)",
        }}
      />
      <motion.div
        className="absolute top-1/4 -left-24 h-96 w-96 rounded-full blur-[120px]"
        style={{ background: "color-mix(in oklab, var(--accent) 30%, transparent)" }}
        animate={{ y: [0, 40, 0], x: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full blur-[140px]"
        style={{ background: "color-mix(in oklab, var(--accent-2) 26%, transparent)" }}
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

function ProfileObject() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 140, damping: 18 });

  return (
    <div
      ref={ref}
      // Haqiqiy rasm bo'lmasa, telefonda katta monogram kartochkasi faqat joy egallaydi
      className={`relative mx-auto w-full max-w-sm ${SITE.photo ? "" : "hidden lg:block"}`}
      style={{ perspective: "1200px" }}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="relative rounded-3xl border border-border-strong bg-card p-5"
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", boxShadow: "var(--shadow-elevated)" }}
        >
          <div
            className="absolute inset-0 rounded-3xl opacity-60"
            style={{
              background:
                "linear-gradient(140deg, color-mix(in oklab, var(--accent) 18%, transparent), transparent 45%)",
            }}
          />
          <div className="relative overflow-hidden rounded-2xl" style={{ transform: "translateZ(40px)" }}>
            <Portrait />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          </div>
          <div className="relative mt-5 flex items-end justify-between" style={{ transform: "translateZ(60px)" }}>
            <div>
              <p className="display text-2xl uppercase">{SITE.fullName}</p>
              <p className="eyebrow mt-1.5">{SITE.location}</p>
            </div>
            {SITE.available ? (
              <span className="flex items-center gap-1.5 rounded-full border border-border-strong px-2.5 py-1 font-mono text-[10px] tracking-widest text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                AVAILABLE
              </span>
            ) : null}
          </div>
        </motion.div>
      </motion.div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {META.map((m, i) => (
          <motion.span
            key={m}
            className="rounded-full border border-border px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.09, duration: 0.6 }}
          >
            {m}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function HeroStats() {
  const live = VISIBLE_PROJECTS.filter((p) => p.status === "production").length;
  const building = VISIBLE_PROJECTS.filter((p) => p.status === "in-development").length;
  const years = yearsOfExperience();
  const stats = [
    { value: years > 0 ? `${years}+` : "", label: "Years of experience" },
    { value: live || "", label: "Systems in production" },
    { value: building || "", label: "In development" },
  ].filter((s) => s.value !== "");
  if (stats.length === 0) return null;

  return (
    <motion.dl
      className="mt-10 grid max-w-lg grid-cols-3 gap-4 sm:gap-8"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
    >
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className="display text-3xl sm:text-4xl md:text-5xl">{s.value}</dd>
          <p className="eyebrow mt-2 leading-snug whitespace-normal">{s.label}</p>
        </div>
      ))}
    </motion.dl>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const indicator = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24">
      <HeroBackground />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-secondary uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {SITE.available ? (
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
            ) : null}
            {SITE.fullName} · {SITE.location}
          </motion.p>

          <h1 className="display mt-8 text-[clamp(2.4rem,8.4vw,7.2rem)]">
            <WordReveal text="Full stack" />
            <br />
            <WordReveal text="software" delay={0.08} />
            <br />
            <span className="grad-text">
              <WordReveal text="engineer." delay={0.16} />
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-lg text-base leading-relaxed text-secondary md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {SITE.headline}
          </motion.p>

          <HeroStats />

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <Magnetic>
              <a
                href="#work"
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
              >
                View projects
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            {SITE.cv ? (
              <Magnetic>
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="CV"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-3 text-sm text-secondary transition-colors hover:text-foreground"
                >
                  <FileText size={15} /> Resume
                </a>
              </Magnetic>
            ) : null}
            {SITE.github ? (
              <Magnetic>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  data-cursor=""
                  className="grid h-11 w-11 place-items-center rounded-full border border-border text-secondary transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <Github size={16} />
                </a>
              </Magnetic>
            ) : null}
            {SITE.linkedin ? (
              <Magnetic>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  data-cursor=""
                  className="grid h-11 w-11 place-items-center rounded-full border border-border text-secondary transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <Linkedin size={16} />
                </a>
              </Magnetic>
            ) : null}
          </motion.div>
        </div>

        <ProfileObject />
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3"
        style={{ opacity: indicator }}
      >
        <span className="eyebrow">Scroll to explore</span>
        <div className="relative h-12 w-px overflow-hidden bg-border-strong">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <ArrowDown size={14} className="text-muted-foreground" />
      </motion.div>
    </section>
  );
}
