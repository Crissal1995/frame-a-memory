# My Placeholder Company — company website

The public company website for **My Placeholder Company**. It presents who we are,
shows our products up front, and sends visitors to our separate product site for
events, kits, inquiries and checkout.

- **This site:** company story, products overview, how it works, gallery, contact.
- **Product site:** `https://frame-a-memory.cristianosalerno1.workers.dev` — the
  event inquiry form and kit checkout live there.

This site does **not** sell anything, has no checkout, no inquiry form, and shows
**no prices**. Prices and legal terms live on the product site.

---

## Stack

- [Astro](https://astro.build) (static output, no adapter)
- TypeScript with `strict: true`
- Tailwind CSS v4 (CSS-first `@theme` tokens)
- Astro content collections validated with Zod
- **bun** for installs and scripts
- Vitest for the small unit/content test suite
- oxlint + oxfmt (same tooling as the product site)
- Hosted on **Cloudflare Pages** (its own Pages project)

The visual identity (colours, radius, shadows, fonts, logo, footer structure
and gallery/product illustrations) is shared with the product site so both feel
like one brand. Common code can be extracted into `packages/` at the monorepo
root when it becomes worth sharing; today the two sites intentionally keep
their own copy of the components.

---

This site lives in the `apps/company-site` workspace of a bun monorepo. The
repository root owns dependency installation and the shared tooling (lint,
format, hooks, CI); this directory owns everything Astro-specific.

---

## Getting started

Prerequisites: [bun](https://bun.sh) `1.4.5` (the version pinned in CI and
Cloudflare Pages).

Run the install once from the **repository root**, then start this site:

```bash
bun install                       # at the monorepo root
cp apps/company-site/.env.example apps/company-site/.env   # optional; analytics only
bun run dev:company-site          # from the root; http://localhost:4322
```

Or work from this directory, which also works because `bun` resolves the
hoisted workspace dependencies:

```bash
cd apps/company-site
bun run dev
```

### Scripts

App-level scripts (run from this directory, or with `bun run --filter company-site <script>` from the root):

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `bun run dev`     | Start the Astro dev server on port 4322         |
| `bun run build`   | Build the static site into `dist/`              |
| `bun run preview` | Preview the production build locally            |
| `bun run check`   | `astro check` (must pass with zero diagnostics) |
| `bun run test`    | Run Vitest once (`test:watch` for watch mode)   |
| `bun run deploy`  | Direct upload of `dist/` with Wrangler Pages    |

Repo-wide scripts (run from the repository root):

| Command                     | What it does                      |
| --------------------------- | --------------------------------- |
| `bun run lint` / `lint:fix` | Lint every workspace with oxlint  |
| `bun run format`            | Format every workspace with oxfmt |
| `bun run build`             | Build all sites                   |
| `bun run test`              | Run all test suites               |

Recommended pre-push check (from the repository root):

```bash
bun run format:check && bun run lint && bun run check && bun run test && bun run build
```

---

## Project structure

```text
src/
  assets/
    about/            # About-section image
    gallery/          # Gallery strip images (auto-discovered)
    products/         # Product card images
  components/         # Header, Hero, ProductCard, About, HowItWorks, Gallery, Contact, Footer
  config/
    site.ts           # Site identity, contact, legal, social, analytics, SEO defaults
    strings.ts        # All user-facing UI copy (English)
  content/
    products/         # One JSON file per product
    team/             # One JSON file per team member
    values/           # One JSON file per value
  data/gallery.ts     # Gallery alt text and captions
  layouts/Layout.astro
  lib/links.ts        # productLink() — the only place product URLs are built
  pages/
    index.astro       # Single page with anchor sections
    404.astro
    robots.txt.ts
  styles/global.css   # Theme tokens, base styles, shared components
public/
  favicon.svg
  og.png
```

---

## Editing content

### Site identity and contact details

Edit `src/config/site.ts`:

- `name`, `shortName`, `tagline`, `description`
- `productUrl` — **the single source of truth for the product site**
- `contact.email`, `contact.phone` (optional), `contact.city`
- `legal.kvk`, `legal.vat`
- `social.instagram`, `social.facebook`
- `analytics.plausible` (disabled by default)
- `seo.defaultTitle`, `seo.ogImage`

Every outbound product link is built with `productLink()` from
`src/lib/links.ts`. Do not hard-code the product URL anywhere else.

### Products (hero cards)

Add/edit JSON files in `src/content/products/`. The schema lives in
`src/content.config.ts`:

```json
{
  "id": "group-events",
  "title": "Group painting events",
  "description": "One line shown on the card.",
  "image": "../../assets/products/group-events.webp",
  "imageAlt": "Describe the image for screen readers.",
  "linkPath": "/events",
  "sortOrder": 1,
  "featured": true
}
```

- `linkPath` is appended to `site.productUrl` (e.g. `/events`, `/kits`).
- The hero shows featured products only, up to **4**, ordered by `sortOrder`.
- **Do not add prices here.** Prices live on the product site.

### Team and values

- `src/content/team/*.json`: `name`, `role`, `bio`, optional `photo`, `sortOrder`.
  If `photo` is omitted, the card shows initials in a brand-coloured circle.
- `src/content/values/*.json`: `title`, `description`, `icon`
  (`people`, `sparkles` or `heart`), `sortOrder`.

### Gallery

Drop web-sized images into `src/assets/gallery/`, then add alt text and an
optional caption in `src/data/gallery.ts` keyed by file name. Images are
optimised automatically by `astro:assets`.

### UI copy and future translation

All static UI strings are in `src/config/strings.ts`. Content that is edited
frequently lives in the content collections. To add Dutch later, add a
`strings.nl.ts` (and translated content files) and switch on locale — no copy is
buried in components.

### Images

Keep committed images web-sized: WebP/AVIF, no full-resolution originals.
`astro:assets` generates responsive variants at build time.

---

## SEO, accessibility and performance

- Canonical URLs, Open Graph and Twitter cards are generated in
  `src/layouts/Layout.astro` from `Astro.site`.
- `Organization` JSON-LD is generated in `src/components/JsonLd.astro`.
- Sitemap via `@astrojs/sitemap`; `robots.txt` via `src/pages/robots.txt.ts`.
- The 404 page is marked `noindex` and excluded from the sitemap.
- Semantic landmarks, a skip link, visible focus outlines, descriptive alt text,
  labelled sections and reduced-motion support are built in.
- Zero client-side JS islands. The only `<script>` on the page is JSON-LD.
- Hero product images are sized for the card grid. The first one is eager with
  `fetchpriority="high"` (LCP); the rest are lazy.
- Plausible analytics is **off by default**. Set `PUBLIC_PLAUSIBLE_DOMAIN` to
  enable it (the script is cookieless, so no cookie banner is required). If you
  enable it, mention analytics in the product site's privacy policy.
- `public/_headers` adds basic security headers on Cloudflare Pages
  (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`).

---

## Deployment — Cloudflare Pages

This site is its own Cloudflare Pages project, connected to the monorepo. The
output is fully static (`output: 'static'`), so no server adapter is needed.

### 1. Connect the repository

1. Push the monorepo to GitHub (public).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and use these settings:

| Setting                    | Value                                                                     |
| -------------------------- | ------------------------------------------------------------------------- |
| **Production branch**      | `main`                                                                    |
| **Framework preset**       | `Astro`                                                                   |
| **Root directory**         | `apps/company-site`                                                       |
| **Build command**          | `cd ../.. && bun install --frozen-lockfile && bun run build:company-site` |
| **Build output directory** | `dist`                                                                    |
| **Build watch paths**      | `apps/company-site/*`, `packages/*`, `bun.lock`, `package.json`           |

The build command walks up to the workspace root, installs the single shared
lockfile, then builds only this app. Pages resolves the output directory
relative to the configured root directory.

4. Add environment variables under **Settings → Environment variables**
   (Production **and** Preview):

| Variable                  | Value              | Required    |
| ------------------------- | ------------------ | ----------- |
| `BUN_VERSION`             | `1.4.5`            | **Yes**     |
| `NODE_VERSION`            | `22`               | Recommended |
| `PUBLIC_PLAUSIBLE_DOMAIN` | e.g. `example.com` | Optional    |

`BUN_VERSION` is the documented Cloudflare Pages variable that pins the Bun
version used during the build. Keeping it equal to the version in
`package.json` (`packageManager`) and the root `bun.lock` avoids “works locally,
fails on Pages” surprises.

5. Deploy. Every push to `main` deploys automatically.

> **Note on the placeholder production URL:** `SITE` in `astro.config.mjs`
> currently uses the URL from the brief
> (`https://my-placeholder-domain.cristianosalerno1.workers.dev`). A new Pages
> project is served at `<project>.pages.dev`; attach the real apex domain and
> update `SITE`, then redeploy. Cloudflare Pages custom domains cannot use a
> `*.workers.dev` hostname — that is the Workers account subdomain — so the
> placeholder URL must be replaced before launch.

> **If the build log shows an automatic npm install before the build command**,
> set `SKIP_DEPENDENCY_INSTALL=1` as well, so only the explicit
> `bun install --frozen-lockfile` runs.

### 2. Direct upload (optional)

`wrangler.toml` points at `dist/`. After authenticating Wrangler:

```bash
# from the repository root
bun run build:company-site
bun run deploy:company-site
# equivalent to: wrangler pages deploy dist --project-name=my-placeholder-company
```

The Git integration above remains the primary deployment path.

### 3. Custom domain and `www` redirect

In Cloudflare Dashboard → **Workers & Pages → [this project] → Custom domains**:

1. Add the apex domain, e.g. `example.com`. If the domain is on Cloudflare, the
   required DNS record is created automatically.
2. Add `www.example.com` to the same Pages project (or create a proxied CNAME
   from `www` to the Pages project). The redirect rule below needs `www` to
   resolve through Cloudflare.
3. Create the redirect: **Rules → Redirect Rules → Create rule**
   - **Name:** `www to apex`
   - **When incoming requests match:** Custom filter expression
     `http.host eq "www.example.com"`
   - **Then:** Static redirect to `https://example.com`
   - **Status code:** `301`
   - **Preserve query string:** enabled
   - (Optional) preserve the path by using a dynamic expression such as
     `concat("https://example.com", http.request.uri.path)`.
4. Update `SITE` in `astro.config.mjs` and the analytics domain in
   `src/config/site.ts` to the real domain, then redeploy so canonical URLs,
   Open Graph tags, the sitemap and `robots.txt` all use the apex domain.

### 4. Product subdomain (`frame-a-memory.DOMAIN`)

The intended layout is:

- `https://DOMAIN` → this company site
- `https://frame-a-memory.DOMAIN` → the product site

To set it up (in the **product** Cloudflare project):

1. Open the product's Cloudflare Pages project → **Custom domains**.
2. Add `frame-a-memory.DOMAIN` and let Cloudflare create the DNS record
   (a proxied CNAME from `frame-a-memory` to the product's `*.pages.dev` host).
3. In this repo, change **one line** in `src/config/site.ts`:

   ```ts
   productUrl: 'https://frame-a-memory.DOMAIN',
   ```

4. Redeploy this site. All product links (hero cards, header/footer CTAs,
   privacy/terms links, inquiry-form link) update automatically.

> **Important `workers.dev` caveat:** `workers.dev` subdomains cannot be
> nested or delegated. The URL
> `https://frame-a-memory.my-placeholder-domain.cristianosalerno1.workers.dev`
> **cannot exist**; the subdomain-per-product layout requires a real custom
> domain. Until the real domain is attached, `productUrl` deliberately points
> to the product's current, working `workers.dev` deployment so every link
> resolves.

### 5. Verify the product links in production

After deploying:

```bash
# The product URL should appear only in src/config/site.ts
rg "frame-a-memory" src

# Every outbound product URL in the built page
rg -o 'https://frame-a-memory[^"]*' dist/index.html | sort -u

# Check the target pages respond
for path in "" /events /kits /events#event-inquiry /privacy /terms; do
  url="https://frame-a-memory.cristianosalerno1.workers.dev${path}"
  printf '%s -> ' "$url"
  curl -s -o /dev/null -w '%{http_code}\n' "$url"
done
```

Then open the deployed site, tab through the hero cards with the keyboard, and
confirm each card and CTA opens the matching page on the product site in the
same tab.

---

## Public repository hygiene

- No secrets, private emails, phone numbers or addresses are committed. Replace
  the placeholder values with details you explicitly approve for publication.
- `.env` is gitignored; `.env.example` documents the optional variables.
- `node_modules/`, `dist/`, `.astro/`, `.wrangler/` and `.env` are gitignored.
- Images are web-sized WebP/AVIF before committing.

---

## Placeholders to replace before launch

| Placeholder                                      | Where                                                                   |
| ------------------------------------------------ | ----------------------------------------------------------------------- |
| Company name and short name                      | `src/config/site.ts` (`name`, `shortName`), `README`, root `LICENSE`    |
| Tagline and mission/description                  | `src/config/site.ts`, `src/config/strings.ts` (`hero.mission`)          |
| Product titles, descriptions, images, link paths | `src/content/products/*.json`, `src/assets/products/`                   |
| Team names, roles, bios, optional photos         | `src/content/team/*.json`                                               |
| Values copy                                      | `src/content/values/*.json`                                             |
| Gallery images, alts and captions                | `src/assets/gallery/`, `src/data/gallery.ts`                            |
| Contact email                                    | `src/config/site.ts` (`contact.email`)                                  |
| Optional phone (currently omitted)               | `src/config/site.ts` (`contact.phone`)                                  |
| City/region                                      | `src/config/site.ts` (`contact.city`)                                   |
| Country code                                     | `src/config/site.ts` (`contact.countryCode`)                            |
| KVK and VAT numbers                              | `src/config/site.ts` (`legal`)                                          |
| Social URLs                                      | `src/config/site.ts` (`social`)                                         |
| Production domain                                | `astro.config.mjs` (`SITE`) and `src/config/site.ts` (Plausible domain) |
| Product URL after subdomain setup                | `src/config/site.ts` (`productUrl`) only                                |
| Open Graph image                                 | `public/og.png` (currently a shared brand placeholder)                  |
| License                                          | root `LICENSE`                                                          |
| Cloudflare project name                          | `package.json` (`deploy`), `wrangler.toml`, README                      |

Legal pages are intentionally **not** duplicated here. The footer links to the
product site's `/privacy` and `/terms`. This site has no form and sets no
cookies by default, so it does not need its own privacy page unless you add
data-collecting features later.

---

## License

See the root `LICENSE` file (placeholder — choose a license before publishing).
