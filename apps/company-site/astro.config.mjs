// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * Canonical production origin.
 *
 * TODO(placeholder): replace this with the real apex domain once it is
 * attached, e.g. `https://my-placeholder-company.com`. Until then the site is
 * served from the Cloudflare Pages `workers.dev` URL below.
 *
 * This is the single source of truth for canonical URLs, Open Graph tags,
 * the sitemap and robots.txt (via `Astro.site`).
 */
const SITE = 'https://my-placeholder-domain.cristianosalerno1.workers.dev';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  // Fixed dev port so every site in the monorepo can run at once.
  server: { port: 4322 },
  integrations: [
    sitemap({
      // The 404 page is not a real destination and should not be indexed.
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
