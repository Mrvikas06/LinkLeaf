# Architecture & Product Decisions

## Day 1: Project Setup

- **Package manager**: `pnpm` (`12.30.1`) with `pnpm-workspace.yaml` (`allowBuilds` for `esbuild` and `sharp`).
- **Framework & Language**: Next.js 16 (App Router, Turbopack dev) with TypeScript `strict: true` and `noUncheckedIndexedAccess: true`.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` and `@import 'tailwindcss'` in `src/app/globals.css`.
- **Routing**: Section 3 route groups `(marketing)`, `(auth)`, `(app)`, dynamic `[username]`, and `api/` routes.
- **Linting & Formatting**: ESLint 9 flat config (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`, `eslint-config-prettier/flat`) plus Prettier (`singleQuote: true`, `printWidth: 100`).
- **Validation & Constants**: Zod (`v4`) environment schema in `src/lib/validation/env.ts` with optional Day 3+/10+/11+ secrets so builds succeed without credentials; reserved app route names centralized in `src/lib/constants.ts`.
- **Testing**: Vitest 3 with `jsdom` and `@testing-library/react` / `@testing-library/jest-dom`.
- **CI**: GitHub Actions `.github/workflows/ci.yml` running lint, format check, typecheck, unit tests, and Next.js production build on `main` pushes and pull requests.
- **Licence**: MIT (`LICENSE`).
