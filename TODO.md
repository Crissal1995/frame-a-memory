What's built

 A static Astro one-pager with 8 committed steps:

 1. Scaffold — Astro 7 + TypeScript strict + Tailwind + ESLint + Prettier +
    astro check
 2. Content — Zod-validated collections: products, packages, faq,
    testimonials, plus a gallery pipeline
 3. Layout & tokens — Layout.astro, Header, Footer, Logo, design tokens
 4. Sections — Hero, How it works, Gallery, Testimonials, Occasions, Sizes
    & pricing, Buy a kit, FAQ
 5. Form — EventForm with client-side Zod validation, honeypot, Web3Forms,
    success/error states, no email in HTML
 6. Payments — every kit variant links to its Stripe Payment Link through
    one BuyButton.astro
 7. SEO/a11y — OG tags, canonical, LocalBusiness JSON-LD, sitemap,
    robots.txt, /privacy + /terms placeholders, skip link, focus states,
    reduced-motion
 8. Docs/deploy — README, LICENSE placeholder, .env.example, wrangler.toml,
    .gitignore

 Notable decisions (deviating from the brief):
 - bun instead of pnpm (per your instruction) — noted in the README.
 - Astro 7 is current stable, which forced Tailwind v4 (CSS-first @theme
   tokens, no JS config) and Zod v4 (z.email(), z.url()). All tokens live
   in src/styles/global.css.
 - Business name and tagline are both "Paint a Piece, Frame a Memory" as
   you specified.

 Placeholders to replace

 - Domain — astro.config.mjs (https://example.com)
 - Contact — email, phone, city in src/config/site.ts
 - KVK / VAT — src/config/site.ts
 - Social links — Instagram/Facebook in src/config/site.ts
   until set
 - Stripe Payment Links — https://buy.stripe.com/test_TODO_* in
   src/content/products/*.json
 - Logo + brand colors — current SVG logo and terracotta/cream palette are
   placeholders (send me your direction and I'll swap them)
 - Real images — hero, gallery, products, packages, testimonials,
   public/og.png (all generated placeholders)
 - Legal text — /privacy and /terms are TODO placeholders
 - LICENSE — placeholder at repo root

 Deploy to Cloudflare Pages

 1. Push the repo to a public GitHub repository.
 2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to
    Git.
 3. Select the repo, then set:
     - Production branch: main
     - Build command: bun install && bun run build
     - Output directory: dist
 4. Add environment variable PUBLIC_WEB3FORMS_ACCESS_KEY (and optionally
    PUBLIC_PLAUSIBLE_DOMAIN).
 5. Deploy — pushes to main deploy automatically. (It's fully static, so no
    server adapter is needed.)

 Enable iDEAL | Wero in Stripe

 1. Create a Payment Link per kit variant (grid size × frame color) in the
    Stripe dashboard.
 2. Ensure iDEAL and Wero are enabled for each link (Stripe surfaces them
    based on customer country/currency).
 3. Paste each link into the matching stripePaymentLinks entry in
    src/content/products/*.json.
 4. Redeploy.

 One heads-up: scripts/generate-placeholders.mjs regenerates all
 placeholder images (bun scripts/generate-placeholders.mjs) — useful when
 you replace them with real photos. And the future webshop path is
 documented in the README (BuyButton is the single swap point;
 SSR/adapter/cart locations are noted).
