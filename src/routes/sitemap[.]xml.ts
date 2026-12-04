import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/data/site";
import { VISIBLE_PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        if (!SITE.url) return new Response("Not found", { status: 404 });
        const urls = ["/", ...VISIBLE_PROJECTS.filter((p) => !p.draft).map((p) => `/projects/${p.id}`)];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
