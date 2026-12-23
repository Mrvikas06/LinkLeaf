# Architecture & Product Decisions

## Day 1: Project Setup

- **Package manager**: `pnpm` (`12.30.1`) with `pnpm-workspace.yaml` (`allowBuilds` for `esbuild` and `sharp`).
- **Framework & Language**: Next.js 16 (App Router, Turbopack dev) with TypeScript `strict: true` and `noUncheckedIndexedAccess: true`.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` and `@import 'tailwindcss'` in `src/app/globals.css`.
- **Routing**: Section 3 route groups `(marketing)`, `(auth)`, `(app)`, dynamic `[username]`, and `api/` routes.
