# Linkleaf

Linkleaf is an open-source, self-hostable link-in-bio platform designed for creators, writers, and independent studios. It pairs a warm editorial aesthetic with strict TypeScript, PostgreSQL Row Level Security, SSRF-hardened link unfurling, and cookieless privacy-first analytics.

[![CI](https://github.com/Mrvikas06/LinkLeaf/actions/workflows/ci.yml/badge.svg)](https://github.com/Mrvikas06/LinkLeaf/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-2F6B4F.svg)](./LICENSE)

## Overview

Linkleaf gives every creator a single fast, customizable public page (`/[username]`) powered by one shared renderer used in both the live editor preview and the server-rendered public route. All features are free with no paywalls or tracking cookies.

## Screenshot

### Public Profile 404 State

![Linkleaf custom 404 state for unclaimed or unpublished handles](./docs/screenshots/not-found.png)

Additional screenshots (editor workspace, theme playground, analytics dashboard, and live public profiles) will be added to `docs/screenshots/` once the landing page and end-to-end polish milestones are completed.

## Features

### Authoring and Rich Blocks

- **Split-view editor** with live 375px phone preview (collapses to Edit / Preview tabs on mobile).
- **Drag-and-drop and keyboard sorting** powered by `@dnd-kit`, plus hide/show toggles and delete with 8-second undo.
- **Draft vs. published snapshots** so live public pages remain unchanged until you explicitly publish.
- **Nine modular block types**, each isolated with its own Zod schema, form, and view:
  - Standard link
  - Visual card (with URL unfurling)
  - Video embed (YouTube `youtube-nocookie.com` and Vimeo allowlist)
  - Music embed (Spotify and SoundCloud allowlist)
  - Image block (URL or direct upload up to 2 MB)
  - Offer card (headline, badge, promo code, CTA)
  - PDF resume with inline preview (up to 5 MB)
  - Email-delivered free download (expiring HMAC-signed links via Resend)
  - Contact form (honeypot and rate-limit protected)

### Themes and Public Pages

- **Theme engine** with 30 original JSON themes (editorial, botanical, and night collections), all automatically tested for WCAG AA contrast.
- **Typography and shape controls**: 3 title fonts (`Newsreader`, `Instrument Sans`, `Geist Mono`), 20 corner styles, and `plain` vs. `card` layouts.
- **Live preview before saving**, persisted via debounced autosave.
- **Fast server-rendered `/[username]` route** with tag-based caching, publish-time revalidation, custom SEO metadata, custom favicon uploads, and dynamic 1200x630 OpenGraph images via `next/og`.

### Files, Messaging, and Privacy-First Analytics

- **File validation by magic bytes** (images up to 2 MB, PDFs up to 5 MB) with private storage for email-gated downloads.
- **Creator inbox** (`/inbox`) to read, mark read/unread, and delete visitor messages.
- **Cookieless analytics** (`/analytics`) using daily rotating UTC salted HMAC-SHA256 visitor hashes and bot filtering. Tracks views, unique visitors, clicks, click-through rate, top links, normalized referrers, and ISO country codes across `Today`, `7 days`, `30 days`, and `All time`.

### Security

- Strict Zod validation on all API inputs and URLs (allowing only `http`, `https`, and `mailto` links).
- PostgreSQL Row Level Security (`FORCE ROW LEVEL SECURITY`) isolating creator data across profiles, pages, blocks, events, messages, leads, and uploads.
- `scrypt` password hashing and HMAC-SHA256 signed `HttpOnly` session cookies, plus optional Google OAuth.
- SSRF-hardened URL unfurling that blocks private/loopback/metadata IP ranges and internal hostnames on every manual redirect hop, with strict timeout and byte limits.
- Rate limiting on contact, download, tracking, and unfurl endpoints.

## Tech Stack

| Layer      | Technology                                  |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)          |
| Language   | TypeScript (strict mode)                    |
| Styling    | Tailwind CSS v4                             |
| Database   | PostgreSQL 16 (`pg` + SQL migrations/RLS)   |
| Drag/Drop  | `@dnd-kit/core`, `@dnd-kit/sortable`        |
| Validation | Zod                                         |
| Email      | Resend REST API (with dev console fallback) |
| Testing    | Vitest, React Testing Library               |
| Tooling    | pnpm workspaces, ESLint 9, Prettier         |

## Project Structure

```text
.
├── apps/
│   └── web/                  # Next.js web application
│       └── src/
│           ├── app/          # App Router routes (marketing, auth, app, [username], api)
│           ├── components/   # Shared UI components and theme provider
│           ├── features/     # auth, editor, blocks, themes, public, inbox, analytics
│           └── lib/          # db, auth, uploads, email, unfurl, rate-limit, validation
├── db/
│   ├── migrations/           # Numbered PostgreSQL schema, indexes, triggers, and RLS
│   └── seed.sql              # Fictional sample profiles and blocks for local testing
├── docs/
│   ├── decisions.md          # Architectural and daily implementation decisions
│   └── screenshots/          # README preview images
└── docker-compose.yml        # Local PostgreSQL 16 container
```

## Local Setup

### Prerequisites

- Node.js 22 or newer
- `pnpm`
- Docker Desktop (for local PostgreSQL)

### Installation

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/Mrvikas06/LinkLeaf.git
   cd LinkLeaf
   pnpm install
   ```

2. Create `apps/web/.env.local` from [.env.example](./.env.example):

   ```bash
   cp .env.example apps/web/.env.local
   ```

   Set `AUTH_SECRET` to a random 32+ character string. `DATABASE_URL` defaults to the local Docker Postgres instance.

3. Start PostgreSQL and apply migrations automatically:

   ```bash
   docker compose up -d
   ```

4. Optionally load sample seed data (creates a published sample profile at `/ada-lovelace`):

   ```bash
   docker exec -i linkleaf-postgres psql -U linkleaf -d linkleaf < db/seed.sql
   ```

5. Start the development server:

   ```bash
   pnpm dev
   ```

   Open `http://localhost:3000`. Visit `/signup` to create an account and complete onboarding, `/editor` to customize your page, `/inbox` for messages, `/analytics` for stats, and `/dev/ui` for the design system preview.

## Environment Variables

| Variable                | Required | Purpose                                                              |
| ----------------------- | -------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`   | Yes      | Canonical base URL (e.g. `http://localhost:3000`)                    |
| `DATABASE_URL`          | Yes      | PostgreSQL connection string                                         |
| `AUTH_SECRET`           | Yes      | Secret used for session cookies and download link signatures         |
| `GOOGLE_CLIENT_ID`      | Optional | Enables Google OAuth sign-in                                         |
| `GOOGLE_CLIENT_SECRET`  | Optional | Enables Google OAuth sign-in                                         |
| `RESEND_API_KEY`        | Optional | Sends download emails via Resend (logs to console if unset)          |
| `ANALYTICS_SALT_SECRET` | Optional | Secret for daily visitor hash rotation (falls back to `AUTH_SECRET`) |

## Scripts

Run from the repository root:

- `pnpm dev` — Start the Next.js development server
- `pnpm build` — Build the production bundle
- `pnpm lint` — Run ESLint
- `pnpm format` — Format files with Prettier
- `pnpm format:check` — Verify Prettier formatting
- `pnpm typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `pnpm test` — Run the Vitest unit and component test suite

## Development Status

Days 1 through 11 of the 14-day build plan are complete and verified in CI. Remaining milestones cover the full landing page and theme playground (Day 12), account management and Playwright end-to-end tests (Day 13), and open-source release polish (Day 14). Architectural notes are tracked in [docs/decisions.md](./docs/decisions.md).

## License

MIT — see [LICENSE](./LICENSE).
