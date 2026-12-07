# Paint a Piece, Frame a Memory

A fast, static one-page marketing site for a group painting experience: people paint
tiles together and the tiles are framed as one shared piece. The site converts visitors
into **event inquiries** and **kit purchases**.

- **Stack:** Astro (static output), TypeScript (strict), Tailwind CSS v4, Zod content collections
- **Package manager:** bun
- **Forms:** Web3Forms (honeypot + client-side Zod validation)
- **Payments (Phase 1):** Stripe Payment Links, one per kit variant, with iDEAL | Wero

> Note: the original brief said pnpm, but this project was set up with **bun** at the
> owner's request. All scripts use `bun`.

---

## Getting started

Prerequisites: [bun](https://bun.sh) `>= 1.4`.

```bash
bun install
cp .env.example .env
# edit .env and set PUBLIC_WEB3FORMS_ACCESS_KEY (get one at https://web3forms.com)
bun dev
```

### Scripts

| Command                   | What it does                                                                   |
| ------------------------- | ------------------------------------------------------------------------------ |
| `bun dev`                 | Start the dev server                                                           |
| `bun build`               | Production build into `dist/`                                                  |
| `bun preview`             | Create/update a Cloudflare Preview for the current branch (`wrangler preview`) |
| `bun preview:local`       | Preview the production build locally (`astro preview`)                         |
| `bun check`               | Type-check with `astro check` (must pass)                                      |
| `bun lint` / `lint:fix`   | Lint with ESLint                                                               |
| `bun format`              | Format with Prettier                                                           |
| `bun test` / `test:watch` | Run unit tests with Vitest (`vitest run` / `vitest`)                           |
| `bun run deploy`          | Upload `dist/` to Cloudflare Pages via wrangler                                |

---

## Testing & CI

Unit tests live next to the code they cover (`src/**/*.test.ts`) and run with
[Vitest](https://vitest.dev) via `bun test`. They cover:

- pure helpers (`src/lib/price.ts`),
- the site/string config and the event-form validation schema,
- the Zod content collections (schema validity, `tileCount` ↔ `gridSize`,
  Stripe link ↔ frame-color parity, referenced images, unique `sortOrder`s).

`.github/workflows/ci.yml` runs on every push to `main` and every pull request:

```text
bun run format:check → bun run lint → bun run check → bun run test → bun run build
```

The same checks are defined as local hooks in `prek.toml` ([prek](https://prek.j178.dev)),
so they can run on every commit too:

```bash
prek install          # install the git pre-commit shim
prek run --all-files  # run the checks manually
```

---

## Content editing guide

All editable content is validated by Zod. Entry ids come from file names, so keep
file names stable.

### `src/content/products/*.json`

Kit products (grid size, tile count, price, frame colors, Stripe links, images).
Add a new kit = add a new JSON file with a unique file name and a unique `sortOrder`.

```json
{
  "name": "The Square",
  "gridSize": "5x5",
  "tileCount": 25,
  "suggestedGroupSize": "5–10",
  "frameColors": ["Natural oak", "Black", "White"],
  "price": 129,
  "stripePaymentLinks": {
    "Natural oak": "https://buy.stripe.com/...",
    "Black": "https://buy.stripe.com/...",
    "White": "https://buy.stripe.com/..."
  },
  "images": ["../../assets/products/kit-5x5.webp"],
  "description": "...",
  "sortOrder": 3
}
```

- `price` is in EUR.
- Every `frameColors` entry must have a matching key in `stripePaymentLinks`.

### `src/content/packages/*.json`

Event packages (occasions). Omit `startingPrice` to show "On request".

### `src/content/faq/*.json`

FAQ entries, ordered by `sortOrder`.

### `src/content/testimonials/*.json`

Testimonials. `image` is optional.

### Gallery images

Drop optimized images (`.webp`/`.jpg`/`.avif`) into `src/assets/gallery/` — they are
picked up automatically. Add alt text/captions in `src/data/gallery.ts` (keyed by file
name). **Commit web-sized images only, never full-resolution originals.**

### Static UI copy

`src/config/strings.ts` holds all static user-facing copy in English. To add Dutch,
create `strings.nl.ts` with the same shape and switch on locale.

### Brand & site config

- `src/config/site.ts` — business name, contact, KVK/VAT, socials, form endpoint, analytics
- `astro.config.mjs` — production domain (single source of truth for `Astro.site`)
- `src/styles/global.css` — **design tokens live in the `@theme` block** (Tailwind v4 uses
  CSS-first config; there is no `tailwind.config.js`). Palette, fonts and radii are there.

---

## Placeholders you still need to replace

- [ ] **Domain** — `site` in `astro.config.mjs` (currently `https://example.com`)
- [ ] **Contact** — email, phone, city in `src/config/site.ts`
- [ ] **KVK & VAT numbers** — `src/config/site.ts` and footer
- [ ] **Social links** — Instagram/Facebook in `src/config/site.ts`
- [ ] **Web3Forms access key** — `.env` (see `.env.example`); without it the form is disabled
- [ ] **Stripe Payment Links** — replace every `https://buy.stripe.com/test_TODO_*` in
      `src/content/products/*.json`
- [ ] **Logo & brand colors** — the current logo and palette are clearly marked placeholders
- [ ] **Real images** — hero, gallery, products, packages, testimonials and `public/og.png`
- [ ] **Legal text** — `/privacy` and `/terms` pages are TODO placeholders
- [ ] **LICENSE** — choose a license (placeholder file at repo root)

---

## Deployment (Cloudflare Pages)

### Option A — Git integration (recommended)

1. Push this repo to a public GitHub repository.
2. In Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo and configure:
   - **Production branch:** `main`
   - **Build command:** `bun install && bun run build`
   - **Build output directory:** `dist`
4. Add the environment variable under **Settings → Environment variables**:
   - `PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms access key
   - (optional) `PUBLIC_PLAUSIBLE_DOMAIN` = your domain, if you enable analytics
5. Deploy. Every push to `main` deploys automatically.

> The site is fully static (`output: "static"`), so no server adapter is required.

### Option B — Direct upload

```bash
bun run build
bun run deploy   # wrangler pages deploy dist
```

`wrangler.toml` already points at `dist`.

---

## Enabling iDEAL | Wero in Stripe

1. Create one Payment Link per kit variant in the Stripe dashboard.
2. For each link, enable the payment methods you want to offer: iDEAL and Wero
   (Stripe surfaces the relevant methods based on the customer's country/currency).
3. Copy each link into the matching `stripePaymentLinks` entry in
   `src/content/products/*.json`.
4. Redeploy. No custom checkout code is needed in Phase 1.

---

## Architecture for the future webshop

This site is intentionally Phase 1 (static). The upgrade path is already isolated:

- **Stable product ids** — kit ids come from content file names; keep them stable.
- **One buy button** — all purchase links flow through `src/components/BuyButton.astro`.
  To move to a cart, Stripe Checkout, or Shopify, change only this component.
- **Where the server pieces go later:**
  - Add an SSR adapter (e.g. `@astrojs/cloudflare`) and set `output: "server"` in
    `astro.config.mjs` when you need a cart or server-side pricing.
  - Add cart/checkout logic as an Astro island or an API route under `src/pages/api/`.
  - Product/pricing data stays in the `products` collection so a shop UI can read it
    without a data migration.

---

## Notes

- No cookie banner is included because the site sets no cookies (analytics are off by
  default; Plausible, if enabled, is cookie-less).
- The form does not expose your email address in the HTML; Web3Forms routes submissions
  to the inbox configured in its dashboard.
- Placeholder images are generated by `scripts/generate-placeholders.mjs`
  (`bun scripts/generate-placeholders.mjs`). Replace them with real assets.
