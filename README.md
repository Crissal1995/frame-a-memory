# Paint a Piece — monorepo

One repository for the Paint a Piece / Frame a Memory brand and company sites.
Both are static [Astro](https://astro.build) sites built with **bun** workspaces.

## Layout

```text
apps/
  frame-a-memory/   # product site: events, kits, inquiry form, checkout
  company-site/     # company story, products overview, contact
packages/           # shared code/data/design tokens (see packages/README.md)
```

Each app is self-contained (Astro config, `src/`, `public/`, `wrangler.toml`,
tests) and deploys to its own Cloudflare project. Shared tooling lives at the
root so every app uses the same formatter, linter, TypeScript strictness, git
hooks, Renovate config and CI.

## Getting started

Requires [bun](https://bun.sh) `1.4.5` (pinned in `package.json` and CI).

```bash
bun install
```

Run one site:

```bash
bun run dev:frame-a-memory   # http://localhost:4321
bun run dev:company-site     # http://localhost:4322
```

Run both dev servers at once:

```bash
bun run dev
```

Each app has its own `.env.example`; copy it to `.env` inside the app directory
when the site needs environment variables:

```bash
cp apps/frame-a-memory/.env.example apps/frame-a-memory/.env
cp apps/company-site/.env.example apps/company-site/.env
```

## Commands

Run these from the repository root. They fan out to every workspace with
`bun run --filter`, so a new app under `apps/` is picked up automatically.

| Command                           | What it does                                         |
| --------------------------------- | ---------------------------------------------------- |
| `bun run dev`                     | Start every dev server (ports 4321 and 4322)         |
| `bun run build`                   | Build every site into `apps/<site>/dist/`            |
| `bun run check`                   | `astro check` in every site                          |
| `bun run test`                    | Run every Vitest suite (`test:watch` for watch mode) |
| `bun run lint` / `lint:fix`       | Lint the whole repo with oxlint                      |
| `bun run format` / `format:check` | Format the whole repo with oxfmt                     |
| `bun run deploy:frame-a-memory`   | Deploy the product site with `wrangler deploy`       |
| `bun run deploy:company-site`     | Deploy the company site with `wrangler pages deploy` |

To work inside a single app you can still `cd apps/<site>` and run its own
scripts (`bun run dev`, `bun run build`, `bun run check`, `bun run test`,
`bun run deploy`).

Recommended pre-push check:

```bash
bun run format:check && bun run lint && bun run check && bun run test && bun run build
```

The same checks are defined in `prek.toml` ([prek](https://prek.j178.dev)) and
run in CI (`.github/workflows/ci.yaml`) on every pull request.

> Tooling note: the `format` scripts invoke oxfmt's CLI through bun directly
> (`bun node_modules/oxfmt/bin/oxfmt`). Bun's Windows bin shim can crash
> sporadically even when formatting is clean; invoking the JS entrypoint avoids
> that. `--threads=1` keeps the output deterministic in CI and git hooks.

## Cloudflare

Each site is a separate Cloudflare project connected to this one repository.
Cloudflare supports this by giving every project its own **root directory**;
see the [Pages monorepo docs](https://developers.cloudflare.com/pages/configuration/monorepos/)
and the [Workers monorepo docs](https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/#monorepos).

Because dependencies are installed from the workspace root, the build commands
first walk up to the root, then build the one app.

### Company site (Cloudflare Pages)

| Setting                    | Value                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------- |
| **Root directory**         | `apps/company-site`                                                                   |
| **Build command**          | `cd ../.. && bun install --frozen-lockfile && bun run build:company-site`             |
| **Build output directory** | `dist`                                                                                |
| **Build watch paths**      | `apps/company-site/*`, `packages/*`, `bun.lock`, `package.json`, `tsconfig.base.json` |

### Product site (Cloudflare Workers static assets)

| Setting               | Value                                                                                   |
| --------------------- | --------------------------------------------------------------------------------------- |
| **Root directory**    | `apps/frame-a-memory`                                                                   |
| **Build command**     | `cd ../.. && bun install --frozen-lockfile && bun run build:frame-a-memory`             |
| **Deploy command**    | `bun run deploy` (defaults to `wrangler deploy`)                                        |
| **Build watch paths** | `apps/frame-a-memory/*`, `packages/*`, `bun.lock`, `package.json`, `tsconfig.base.json` |

Notes:

- Build watch paths prevent a change in one app from rebuilding every project.
  Include `packages/*` and `bun.lock` because a shared change can affect any site.
- Cloudflare Pages supports at most five projects per repository.
- If Pages runs an implicit install before the build command, set
  `SKIP_DEPENDENCY_INSTALL=1` so only the explicit `bun install` runs.

## Shared packages

Add code that both sites must agree on (brand data, URLs, utility types,
schemas) under `packages/` and depend on it with `workspace:*`. See
[`packages/README.md`](./packages/README.md). Keep Astro/Tailwind setup per
site; only framework-agnostic code belongs in shared packages.

## Repository conventions

- Single `bun.lock` and `node_modules/` at the root. Do not add lockfiles or
  `node_modules/` inside apps.
- Versions for shared dependencies are aligned across apps so bun installs one
  copy. Update them together.
- App-specific config (`astro.config.mjs`, `tsconfig.json`, `wrangler.toml`,
  `.env.example`) stays in the app directory.
- Root `.gitignore`, `.oxfmtrc.json`, `prek.toml`, `renovate.json5` and
  `.github/` apply to the whole repository.

## History

This repository used to contain only the product site at the root. The company
site was originally a separate Git repository; its full commit history was
imported under `apps/company-site` when the monorepo was created, and the
product site was moved into `apps/frame-a-memory`.

## License

See [LICENSE](./LICENSE). The license is still a placeholder; both original
repositories carried their own placeholder license file.
