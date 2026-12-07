// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Fully static output: `astro build` writes ./dist, which wrangler.jsonc serves as Worker static assets.
export default defineConfig({
  site: "https://dixondidit.com",
  vite: {
    plugins: [tailwindcss()],
  },
});
