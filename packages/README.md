# Shared packages

Workspace packages live in this directory and are installed automatically by
`bun install` (see the `workspaces` field in the root `package.json`).

All packages are private and are consumed by the sites in `apps/` through the
`workspace:*` protocol, for example:

```json
{
  "dependencies": {
    "@frame-a-memory/shared": "workspace:*"
  }
}
```

Add a package by creating `packages/<name>/package.json` with a unique `name`,
then import it from a site. Keep packages framework-agnostic (TypeScript or
plain data) unless there is a good reason not to: Astro and Tailwind are
configured per site.

Candidates for shared code:

- brand data that must stay in sync across sites (contact/legal details, URLs),
- shared TypeScript utilities and types,
- shared content schemas or JSON data,
- design tokens that are truly identical across sites.

Tooling configuration (oxlint, oxfmt, TypeScript strictness, git hooks,
Renovate and CI) intentionally lives at the repository root rather than in this
directory, so every workspace picks it up automatically.
