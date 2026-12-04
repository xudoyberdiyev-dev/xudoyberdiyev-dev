import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Globe,
  Smartphone,
} from "lucide-react";
import { SITE } from "@/data/site";
import {
  VISIBLE_PROJECTS,
  formatPeriod,
  getProject,
  type Project,
} from "@/data/projects";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import {
  DraftBadge,
  ProjectCover,
  StatusBadge,
} from "@/components/ProjectBits";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const project = getProject(params.id);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    if (!p) return {};
    const title = `${p.title} — ${SITE.fullName}`;
    const url = `${SITE.url}/projects/${p.id}`;
    const image = p.images[0]
      ? `${SITE.url}${p.images[0]}`
      : `${SITE.url}/og.png`;
    return {
      meta: [
        { title },
        { name: "description", content: p.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: p.tagline },
        ...(SITE.url
          ? [
              { property: "og:url", content: url },
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
        ...(p.draft ? [{ name: "robots", content: "noindex" }] : []),
      ],
      links: SITE.url ? [{ rel: "canonical", href: url }] : [],
    };
  },
  component: ProjectPage,
});

const LINK_DEFS: {
  key: keyof Project["links"];
  label: string;
  Icon: typeof Globe;
}[] = [
  { key: "live", label: "Live site", Icon: Globe },
  { key: "appStore", label: "App Store", Icon: Smartphone },
  { key: "playMarket", label: "Google Play", Icon: Smartphone },
  { key: "github", label: "Source code", Icon: Github },
];

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const idx = VISIBLE_PROJECTS.findIndex((p) => p.id === project.id);
  const next = VISIBLE_PROJECTS[(idx + 1) % VISIBLE_PROJECTS.length];
  const links = LINK_DEFS.filter((l) => project.links[l.key]);
  const facts = [
    ["Client", project.client],
    ["My role", project.role],
    ["Timeline", formatPeriod(project.period)],
  ].filter(([, v]) => v);

  const sections = (
    [
      ["Overview", project.overview],
      ["The problem", project.problem],
      ["What I built", project.solution],
      ["Hardest part", project.challenge],
      [
        project.status === "production" ? "Results" : "Current stage",
        project.results,
      ],
    ] as [string, string][]
  ).filter(([, body]) => body.trim() !== "");

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-6 pt-36 pb-24">
        <Link
          to="/"
          hash="work"
          className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-foreground"
        >
          <ArrowLeft size={15} /> All projects
        </Link>

        <Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            {project.draft ? <DraftBadge /> : null}
            {project.categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase"
              >
                {c}
              </span>
            ))}
          </div>
          <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4.6rem)]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-secondary">
            {project.tagline}
          </p>
        </Reveal>

        {/* Fakt-panel: ishonch uchun eng muhim joy */}
        <Reveal delay={0.08}>
          <dl
            className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border ${
              facts.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {facts.map(([k, v]) => (
              <div key={k} className="bg-card p-5">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {project.metrics.length > 0 ? (
          <Reveal delay={0.1}>
            <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 md:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-card p-5">
                  <p className="display text-3xl">{m.value}</p>
                  <p className="eyebrow mt-2">{m.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.12}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-border">
            <ProjectCover project={project} />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-10">
            {sections.map(([label, body]) => (
              <Reveal key={label}>
                <h2 className="eyebrow">{label}</h2>
                <p className="mt-3 leading-relaxed text-secondary">{body}</p>
              </Reveal>
            ))}
          </div>

          <aside className="space-y-10">
            <div>
              <h2 className="eyebrow">Technology</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-secondary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            {project.features.length > 0 ? (
              <div>
                <h2 className="eyebrow">Features</h2>
                <ul className="mt-4 space-y-2 text-sm text-secondary">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-accent">—</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {links.length > 0 ? (
              <div className="flex flex-col gap-2">
                {links.map(({ key, label, Icon }) => (
                  <a
                    key={key}
                    href={project.links[key]}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-between gap-2 rounded-2xl border border-border px-4 py-3 text-sm text-secondary transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={15} /> {label}
                    </span>
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            ) : null}
          </aside>
        </div>

        {project.images.length > 1 ? (
          <div className="mt-16 grid gap-4 md:mt-20 md:gap-6">
            {project.images.slice(1).map((src, i) => (
              <Reveal key={src}>
                {/* Bosilganda to'liq o'lchamda ochiladi — telefonda slayd matnini o'qish uchun */}
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                  aria-label="Open full size"
                >
                  <img
                    src={src}
                    alt={`${project.title} — screenshot ${i + 2}`}
                    loading="lazy"
                    decoding="async"
                    width={1920}
                    height={1080}
                    className="aspect-video w-full rounded-2xl border border-border bg-elevated object-cover md:rounded-3xl"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        ) : null}

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-10 md:mt-24">
          <Link
            to="/"
            hash="contact"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
          >
            Discuss a similar project <ArrowUpRight size={16} />
          </Link>
          {next && next.id !== project.id ? (
            <Link
              to="/projects/$id"
              params={{ id: next.id }}
              className="group text-right"
            >
              <span className="eyebrow">Next project</span>
              <span className="mt-1 flex items-center gap-2 text-lg font-medium">
                {next.title}
                <ArrowUpRight
                  size={16}
                  className="text-accent transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ) : null}
        </div>
      </article>
    </PageShell>
  );
}
