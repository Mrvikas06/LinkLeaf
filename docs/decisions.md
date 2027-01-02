# Architecture & Product Decisions

## Day 1: Project Setup

- **Package manager**: `pnpm` (`12.30.1`) with `pnpm-workspace.yaml` (`packages: ['apps/*']`, `allowBuilds` for `esbuild` and `sharp`).
- **Workspace layout**: Next.js web application lives in `apps/web/` with root scripts delegating via `pnpm --filter web`.
- **Framework & Language**: Next.js 16 (App Router, Turbopack dev) with TypeScript `strict: true` and `noUncheckedIndexedAccess: true`.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` and `@import 'tailwindcss'` in `apps/web/src/app/globals.css`.
- **Routing**: Section 3 route groups `(marketing)`, `(auth)`, `(app)`, dynamic `[username]`, and `api/` routes.
- **Linting & Formatting**: ESLint 9 flat config (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`, `eslint-config-prettier/flat`) plus Prettier (`singleQuote: true`, `printWidth: 100`).
- **Validation & Constants**: Zod (`v4`) environment schema in `apps/web/src/lib/validation/env.ts` with optional Day 3+/10+/11+ secrets so builds succeed without credentials; reserved app route names centralized in `apps/web/src/lib/constants.ts`.
- **Testing**: Vitest 3 with `jsdom` and `@testing-library/react` / `@testing-library/jest-dom`.
- **CI**: GitHub Actions `.github/workflows/ci.yml` running lint, format check, typecheck, unit tests, and Next.js production build on `main` pushes and pull requests.
- **Licence**: MIT (`LICENSE`).

## Day 2: Design System

- **Tokens & Contrast**: Section 5 light and dark palettes are defined as CSS custom properties in `apps/web/src/app/globals.css` and typed in `apps/web/src/lib/design/tokens.ts`, with automated WCAG AA contrast ratio tests in `apps/web/src/lib/design/contrast.test.ts`.
- **Fonts & Typography**: Loaded `Newsreader` (400), `Instrument Sans` (400, 500, 600), and `Geist Mono` via `next/font/google` in `apps/web/src/app/layout.tsx`, with utility classes `.text-hero`, `.text-h2`, `.text-h3`, `.text-body`, `.text-small`, `.text-caption`, and `.container-editorial`.
- **Primitives**: Built accessible `Button`, `Input`, `Textarea`, `Card`, `Modal`, `Toast`, and `ThemeToggle` in `apps/web/src/components/ui/` with 44px+ touch targets, 3px accent focus outlines, hover/press motion, `prefers-reduced-motion` support, and disabled/loading/error states.
- **Dark Mode**: Managed via `ThemeProvider` (`data-theme` attribute + `localStorage` + `prefers-color-scheme` fallback) and previewed at `/dev/ui`.

## Day 3: Free PostgreSQL Database

- **Vendor-free PostgreSQL**: Replaced Supabase SDK with standard open-source PostgreSQL (`pg` driver + `postgres:16-alpine` in `docker-compose.yml`), keeping 100% of schema, indexes, triggers, and Row Level Security in portable SQL under `db/migrations/`.
- **RLS without vendor lock-in**: Scoped per-request transactions via `withUserContext` (`set_config('app.current_user_id', ..., true)`) and `withServerContext` (`app.server_role = 'true'`), enforced by `FORCE ROW LEVEL SECURITY` in `db/migrations/008_rls.sql`.
- **Storage metadata**: Replaced hosted storage buckets with `uploads` metadata in `db/migrations/009_uploads.sql` enforcing 2 MB (`avatars`, `media`) and 5 MB (`downloads`) limits.

## Day 4: Auth & Onboarding

- **Self-hosted Auth**: Implemented `scrypt` password hashing (`node:crypto`) and HMAC-SHA256 signed `HttpOnly` session cookies (`linkleaf_session`), plus optional Google OAuth 2.0 with CSRF `state` verification.
- **Route Protection**: Edge middleware (`apps/web/src/middleware.ts`) guards `/onboarding`, `/editor`, `/analytics`, `/inbox`, and `/settings`, backed by full cryptographic session verification in `apps/web/src/app/(app)/layout.tsx`.
- **Username Claim & Onboarding**: Enforced reserved route names in `apps/web/src/lib/constants.ts`, race-safe uniqueness via Postgres `23505` handling in `apps/web/src/features/auth/claim.ts`, and an atomic 4-step onboarding transaction in `/api/onboarding`.

## Day 5: Editor Basics

- **Shared Renderer**: `PageRenderer` (`apps/web/src/features/blocks/components/page-renderer.tsx`) serves both the `PhonePreview` in the editor and the public `/[username]` page.
- **Modular Blocks**: Each block type lives in its own folder (`apps/web/src/features/blocks/link/{schema,form,view}.tsx`).
- **Local Uploads**: Avatars are validated by leading magic bytes (PNG/JPEG/WebP/GIF, max 2 MB) in `apps/web/src/lib/uploads/sniff.ts`, stored under `.data/uploads/avatars/`, recorded in `uploads`, and served with `X-Content-Type-Options: nosniff`.
- **Draft Autosave**: `useAutosave` debounces edits (`800ms`) to `PUT /api/editor/draft`, updating draft `profiles` and `blocks` without altering `published_snapshot`.

## Day 6: Editing Tools

- **Sorting & Accessibility**: Used `@dnd-kit/core` + `@dnd-kit/sortable` with `PointerSensor`, `KeyboardSensor`, live drag announcements, and explicit 44px `Move up` / `Move down` controls in `SortableBlockCard`.
- **Hide, Delete & Undo**: Hidden blocks remain in draft `blocks` (`visible = false`) and are filtered out by `PageRenderer`; deleted blocks are held in `useUndoDelete` for 8 seconds so creators can restore them at their original index.
- **Immutable Publish Snapshots**: `POST /api/editor/publish` writes `published_snapshot` (`buildPublishedSnapshot`) and calls `revalidatePath('/[username]')`, ensuring live public pages stay unchanged during draft edits until published again.

## Day 7: Public Page

- **Public Loader & Snapshot Isolation**: `getPublicPageByUsername` queries `profiles` + `pages` case-insensitively (`lower(username)`) via `withServerContext`, returning `null` unless `published = true` and reading `published_snapshot` when available.
- **Tag-Based Caching**: `getCachedPublicPage` wraps the loader with `unstable_cache` tagged `public-page:<username>`; `POST /api/editor/publish` calls `revalidateTag(..., 'max')` and `revalidatePath('/[username]')`.
- **SEO & Custom Favicons**: `SeoForm` + `PUT /api/editor/draft` persist custom `seo` (`title`, `description`, `noIndex`) and `favicon_url`. `POST /api/uploads/favicon` stores validated `<= 2 MB` images in the existing `media` bucket so `009_uploads.sql` RLS and size constraints apply automatically.
- **Dynamic OpenGraph Images**: `apps/web/src/app/[username]/opengraph-image.tsx` renders a `1200x630` PNG card with `next/og` `ImageResponse` in Linkleaf's warm paper palette (`#F7F1E3`, `#FDF9EE`, `#242320`, `#2F6B4F`).

## Day 8: Rich Blocks & Safe URL Unfurling

- **Modular Block Folders**: Added `visual_card`, `video`, `music`, `image`, and `offer` under `apps/web/src/features/blocks/<type>/`, each with `schema.ts`, `form.tsx`, and `view.tsx`, dispatched uniformly by `BlockRenderer` and validated as a discriminated union in `draftSaveSchema`.
- **Embed Allowlists**: `parseVideoEmbedUrl` (YouTube `youtube-nocookie.com`, Vimeo `player.vimeo.com`) and `parseMusicEmbedUrl` (Spotify, SoundCloud) reject arbitrary iframe origins.
- **SSRF-Hardened URL Unfurling**: `POST /api/unfurl` is authenticated, rate-limited (20 req/min/user via `checkRateLimit`), and calls `unfurlUrl` which validates DNS + IPv4/IPv6 ranges against private/loopback/metadata blocks on every manual redirect hop (max 3), enforces a 4s timeout, and caps response bodies at 512 KB.

## Day 9: Theme Engine & Appearance Customization

- **30 Original JSON Themes**: Organized into `editorial-themes.json`, `botanical-themes.json`, and `night-themes.json` (10 each) and validated by `contrast.test.ts` so every theme passes WCAG AA (`>= 4.5:1`) across text, muted text, accent, and on-accent pairs.
- **Fonts, Corners & Layouts**: Added 3 title fonts (`newsreader`, `instrument-sans`, `geist-mono`), 20 corner styles mapping to `--radius-button`, `--radius-card`, and `--radius-input`, and `plain` vs `card` layout switching in `PageRenderer`.
- **Live Preview Before Saving**: `buildThemeCssVars` applies inline CSS custom properties to `PageRenderer`, `PhonePreview`, and `PublicProfileView` so `AppearancePanel` previews changes immediately and persists them via debounced autosave and immutable publish snapshots.

## Day 10: Files, Downloads, Contact & Inbox

- **PDF Resume Preview**: `POST /api/uploads/pdf` validates `<= 5 MB` PDFs via magic bytes into the `downloads` bucket; `GET /api/resume/[...key]` serves PDFs inline (`Content-Disposition: inline`) only when referenced by a visible published `pdf_resume` block or the owner.
- **Email-Delivered Downloads**: `POST /api/uploads/download` accepts PDFs (`<= 5 MB`) or images (`<= 2 MB`). `POST /api/download` rate-limits by IP and email, records the lead in `leads`, signs a 24-hour HMAC-SHA256 token (`signDownloadToken`), and emails the link via Resend REST API (`sendDownloadEmail`, with a console fallback when `RESEND_API_KEY` is unset). `GET /api/download?token=...` verifies the token and streams the private file as an attachment.
- **Contact Form & Inbox**: `ContactBlockView` submits to `POST /api/contact` with Zod validation, a hidden honeypot field (`website`), and IP rate limiting (5 req / 10 min), storing messages in `messages`. Creators manage read/unread state and deletion in `/inbox` via `withUserContext` + RLS.

## Day 11: Privacy-First Analytics

- **Cookieless Daily Salted Hashing**: `computeVisitorHash` hashes `IP | User-Agent` with a daily UTC-rotating HMAC-SHA256 salt derived from `ANALYTICS_SALT_SECRET` (fallback `AUTH_SECRET`). Neither raw IPs nor cookies are stored.
- **Bot Filtering & Rate Limiting**: `POST /api/track` rate-limits at 120 req/min/IP and silently drops known crawlers, link previewers, and empty User-Agents via `isBotUserAgent`.
- **Dashboard & Date Filters**: `/analytics` queries `events` via `withUserContext` (RLS-enforced) and aggregates views, unique visitors, clicks, CTR, top links, normalized referrers, and 2-letter ISO country codes across `today`, `7d`, `30d`, and `all`.

## Day 12: Landing Page & Legal Pages

- **Original Editorial Landing Page**: Built `SiteHeader`, `UsernameClaimHero`, `PersonaExamples` (3 fictional creators rendered with the real shared `PageRenderer`), `ThemePlayground`, `FaqSection`, and `SiteFooter`.
- **Carrying Design Choice Into Signup**: `buildSignupHref` encodes optional `username`, `theme`, `font`, `corner`, and `layout` into `/signup?...`; `DesignChoiceSaver` persists them in `sessionStorage` and displays a confirmation pill on `/signup`.
- **Legal & Info Pages**: Updated `/about`, `/contact`, `/privacy`, and `/terms` with original copy and consistent navigation framing.
