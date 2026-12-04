import { createFileRoute } from "@tanstack/react-router";
import { SITE, socialLinks } from "@/data/site";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { Experience } from "@/components/sections/Experience";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    links: SITE.url ? [{ rel: "canonical", href: `${SITE.url}/` }] : [],
    meta: SITE.url ? [{ property: "og:url", content: `${SITE.url}/` }] : [],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: SITE.fullName,
          jobTitle: SITE.role,
          ...(SITE.url ? { url: SITE.url } : {}),
          email: SITE.email || undefined,
          address: { "@type": "PostalAddress", addressLocality: "Tashkent", addressCountry: "UZ" },
          sameAs: socialLinks()
            .map((l) => l.href)
            .filter((h) => h.startsWith("http")),
          knowsAbout: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <Work />
      <About />
      <Stack />
      <Experience />
      <Testimonials />
      <Contact />
    </PageShell>
  );
}
