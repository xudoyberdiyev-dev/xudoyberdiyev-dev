import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    viteTsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      server: { entry: "./src/server.ts" },
      // `npm run build:static` — statik ko'rinish (preview uchun)
      ...(process.env["STATIC_PREVIEW"]
        ? { prerender: { enabled: true, crawlLinks: true } }
        : {}),
    }),
    viteReact(),
    nitro(),
  ],
});
