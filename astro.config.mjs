// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Fully static output: `astro build` writes ./dist, which wrangler.jsonc serves as Worker static assets.
// `site` is the canonical origin for page URLs, share images, the sitemap, and the RSS feed.
export default defineConfig({
  site: "https://dixondidit.com",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
