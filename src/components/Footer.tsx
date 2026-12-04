import { NAV, SITE, socialLinks } from "@/data/site";

export function Footer() {
  const social = socialLinks();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-semibold text-white">
              {SITE.initials}
            </span>
            <div>
              <p className="text-sm font-medium">{SITE.fullName}</p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                {SITE.role} · {SITE.location}
              </p>
            </div>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="w-fit text-sm text-secondary transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          {social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
              className="w-fit text-sm text-secondary transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-6 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
        <span>
          © {new Date().getFullYear()} {SITE.fullName}
        </span>
        <span>{SITE.location}</span>
      </div>
    </footer>
  );
}
