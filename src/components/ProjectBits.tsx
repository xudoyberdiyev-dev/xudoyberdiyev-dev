import { STATUS_LABEL, type Project } from "@/data/projects";

export function StatusBadge({ status }: { status: Project["status"] }) {
  const live = status === "production";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
        live ? "border-emerald-500/30 text-emerald-400" : "border-amber-500/30 text-amber-400"
      }`}
    >
      <span className="relative flex h-1.5 w-1.5">
        {live ? null : (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
        )}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-amber-400"}`} />
      </span>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function DraftBadge() {
  return (
    <span className="rounded-full border border-amber-500/50 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-amber-300 uppercase">
      Draft · dev only
    </span>
  );
}

/** Muqova: birinchi skrinshot, bo'lmasa — neytral typografik muqova (soxta mockup emas). */
export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const src = project.images[0];
  if (src) {
    return (
      <img
        src={src}
        alt={`${project.title} — screenshot`}
        loading="lazy"
        width={1920}
        height={1080}
        className={`aspect-video w-full object-cover object-top ${className}`}
      />
    );
  }
  return (
    <div
      className={`relative grid aspect-video w-full place-items-center overflow-hidden bg-elevated ${className}`}
      aria-hidden
    >
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="relative px-8 text-center">
        <p className="display text-3xl md:text-5xl">{project.title}</p>
        <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
          {project.stack.join(" · ")}
        </p>
      </div>
    </div>
  );
}
