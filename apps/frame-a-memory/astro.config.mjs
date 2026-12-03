// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: replace with your production domain before going live.
// This is the single source of truth for canonical URLs, Open Graph tags,
// the sitemap and robots.txt (via `Astro.site`).
const SITE = 'https://example.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  // Fixed dev port so every site in the monorepo can run at once.
  server: { port: 4321 },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
