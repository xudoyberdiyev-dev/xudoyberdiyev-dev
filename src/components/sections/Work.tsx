import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  VISIBLE_PROJECTS,
  formatPeriod,
  type Project,
  type ProjectStatus,
} from "@/data/projects";
import { Reveal, SectionHeading } from "../Reveal";
import { DraftBadge, ProjectCover, StatusBadge } from "../ProjectBits";

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 150,
    damping: 20,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 150,
    damping: 20,
  });

  return (
    <motion.div style={{ perspective: 1400 }}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <Link
          ref={ref}
          to="/projects/$id"
          params={{ id: project.id }}
          data-cursor="VIEW PROJECT"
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
          className="group relative block h-full overflow-hidden rounded-3xl border border-border bg-card p-5 transition-colors duration-500 hover:border-border-strong md:p-7"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] tracking-[0.2em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <StatusBadge status={project.status} />
            {project.draft ? <DraftBadge /> : null}
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-border">
            <div className="transition-transform duration-700 group-hover:scale-[1.03]">
              <ProjectCover project={project} />
            </div>
          </div>

          <h3 className="display mt-6 text-2xl md:text-3xl">{project.title}</h3>
          <p className="mt-2 text-sm text-secondary md:text-base">
            {project.tagline}
          </p>

          {project.metrics.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {project.metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <p className="text-lg font-medium">{m.value}</p>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              {project.stack.slice(0, 4).join(" · ")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium">
              Case study
              <ArrowUpRight
                size={16}
                className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      to="/projects/$id"
      params={{ id: project.id }}
      data-cursor="VIEW"
      className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-border py-5 transition-colors hover:bg-card/60 md:grid-cols-[3rem_1.4fr_1fr_auto_auto] md:px-3"
    >
      <span className="font-mono text-[11px] tracking-[0.2em] text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <p className="truncate text-base font-medium md:text-lg">
          {project.title}
        </p>
        <p className="truncate text-sm text-muted-foreground">
          {project.tagline}
        </p>
      </div>
      <span className="hidden truncate font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase md:block">
        {project.categories.join(" · ")}
      </span>
      <div className="hidden items-center gap-2 md:flex">
        {project.draft ? <DraftBadge /> : null}
        <StatusBadge status={project.status} />
      </div>
      <span className="flex items-center gap-3">
        <span className="hidden font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase lg:inline">
          {formatPeriod(project.period)}
        </span>
        <ArrowUpRight
          size={18}
          className="text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </span>
    </Link>
  );
}

type Filter = "all" | ProjectStatus;

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const featured = VISIBLE_PROJECTS.filter((p) => p.featured);
  const rest = VISIBLE_PROJECTS.filter((p) => !p.featured);
  const filtered = rest.filter((p) => filter === "all" || p.status === filter);

  const count = (s: Filter) =>
    s === "all" ? rest.length : rest.filter((p) => p.status === s).length;
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "production", label: "In production" },
    { id: "in-development", label: "In development" },
  ];

  if (VISIBLE_PROJECTS.length === 0) return null;

  return (
    <section
      id="work"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-32"
    >
      <SectionHeading
        eyebrow="Selected work"
        title="Systems running in real businesses."
        statement="Production platforms I designed, built and shipped — plus what I'm building right now."
      />

      {featured.length > 0 ? (
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.06}>
              <FeaturedCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      ) : null}

      {rest.length > 0 ? (
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h3 className="display text-2xl md:text-3xl">More projects</h3>
            </Reveal>
            <div
              className="-mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:px-0"
              role="tablist"
              aria-label="Filter projects"
            >
              {filters
                .filter((f) => count(f.id) > 0)
                .map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    data-cursor=""
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors ${
                      filter === f.id
                        ? "border-border-strong bg-elevated text-foreground"
                        : "border-border text-secondary hover:text-foreground"
                    }`}
                  >
                    {f.label}{" "}
                    <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                      {count(f.id)}
                    </span>
                  </button>
                ))}
            </div>
          </div>

          <div className="mt-6 border-t border-border">
            {filtered.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={featured.length + rest.indexOf(project)}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
