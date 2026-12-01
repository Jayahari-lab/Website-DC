# DC Growth (`website-dc`)

Full-stack marketing website, consultation & lead booking platform, and staff admin portal for **DC Growth** — a digital growth agency helping service businesses with high-converting websites, practical AI automation, and paid advertising.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Supabase (PostgreSQL + Auth + RLS)**, **Cal.com**, **Resend**, and **Sentry**.

---

## What This Project Does

- **Public Marketing Site (`app/(marketing)/`)**: Dynamic pages for Services, Packages & Pricing, Case Studies / Work (with filtering), Process, About, FAQs, and Legal policies (`/privacy`, `/terms`, `/cookies`), all backed by Supabase with Next.js cache components (`"use cache"`).
- **Lead Capture & Consultation Booking**:
  - Contact form (`/contact`) and consultation qualification flow (`/book`) validated with Zod, protected by IP rate limiting, honeypot spam checks, and idempotency keys.
  - Captures UTM parameters, referrer, landing path, and consent timestamps/policy versions.
  - Integrates with **Cal.com** for scheduling and verifies incoming webhooks via HMAC-SHA256 to correlate bookings to leads and update `/booking-confirmed` via signed confirmation tokens.
- **Staff Admin Portal (`app/admin/`, `app/(admin)/`)**:
  - Authenticated via Supabase Auth + `proxy.ts` route protection.
  - Role-based access control (`admin`, `editor`, `sales_ops`, `viewer`) enforced at both PostgreSQL RLS and Server Component / Server Action layers.
- **Credentials-Free Local Preview Mode**:
  - When Supabase environment variables are unset in non-production (`isPreviewMode()`), public pages automatically render from checked-in seed content (`lib/seed-data.ts`) with a preview banner, and lead submission endpoints return HTTP `503` instead of failing noisily.
- **Email, Consent & Observability**:
  - Transactional internal alerts and prospect acknowledgements via **Resend** (with automatic `console` fallback locally).
  - Consent-gated analytics (`ConsentManager`, disabled by default).
  - End-to-end **Sentry** error tracking, performance tracing, Session Replay, and user feedback widget.

---

## Tech Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| **Framework** | Next.js `16.4.6` (App Router) | `cacheComponents: true`, `partialPrefetching: true`, `proxy.ts` |
| **UI Library** | React `19.3.0`, TypeScript `5` | Server Components + Server Actions |
| **Styling & Icons** | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `lucide-react` | Geist Sans & Geist Mono via `next/font`, CSS custom properties in `app/globals.css` |
| **Database & Auth** | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) | PostgreSQL with Row-Level Security (RLS) & least-privilege RBAC |
| **Validation** | Zod `4.6.7` | Shared schemas in `lib/validation.ts` |
| **Scheduling** | Cal.com | Booking URL + HMAC-SHA256 webhook handler (`lib/booking.ts`) |
| **Transactional Email** | Resend REST API | Configured in `lib/email.ts`; falls back to `console` logger locally |
| **Observability** | Sentry (`@sentry/nextjs` `11.20.0`) | Client, Server, Edge configs + Replay & Feedback |
| **Linting & Testing** | ESLint `9` (`eslint-config-next`), Vitest `3.2.7` | Vitest installed in `devDependencies` (run via `npx vitest`) |

---

## Quick Start

### 1. Run Locally in Preview Mode (No Credentials Required)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without Supabase credentials configured, the app runs in **Preview Mode** using `lib/seed-data.ts` so you can work on UI and marketing pages immediately.

### 2. Run with Full Backend (Supabase, Cal.com, Email)

1. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```
2. Apply the database schema and seed data to your Supabase project:
   - Schema & RLS policies: `supabase/migrations/0001_initial_schema.sql`
   - Seed content: `supabase/seed.sql`
   - Run via Supabase CLI (`supabase db reset` / `supabase db push`) or execute directly in the Supabase SQL Editor.
3. To access `/admin`, create a user in Supabase Auth and insert a matching active row in `public.staff_profiles` with role `'admin'`, `'editor'`, `'sales_ops'`, or `'viewer'`.

---

## Environment Variables

All supported variables are documented in [`.env.example`](.env.example) and parsed in `lib/env.ts`.

| Group | Variables | Purpose |
|-------|-----------|---------|
| **Core Site** | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ENVIRONMENT` | Canonical site URL and environment (`development` \| `preview` \| `staging` \| `production`). Non-production sets `robots: noindex`. |
| **Supabase** | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Public/SSR client keys + server-only service role key for lead inserts, webhook processing, and booking status lookups. |
| **Cal.com** | `NEXT_PUBLIC_CALCOM_BOOKING_URL`, `CALCOM_WEBHOOK_SECRET`, `CALCOM_MEETING_DURATION_MINS`, `CALCOM_MEETING_INSTRUCTIONS` | Consultation booking link, HMAC-SHA256 webhook verification secret, and meeting metadata. |
| **Email** | `EMAIL_PROVIDER` (`console` \| `resend`), `RESEND_API_KEY`, `EMAIL_FROM`, `LEAD_NOTIFICATION_RECIPIENT` | Sends internal lead alerts and prospect confirmations. Defaults to `console`. |
| **Analytics** | `NEXT_PUBLIC_ANALYTICS_ENABLED`, `NEXT_PUBLIC_ANALYTICS_PROVIDER`, `NEXT_PUBLIC_ANALYTICS_ID` | Consent-gated analytics (`plausible` \| `ga4` \| `custom`). Disabled by default (`false`). |
| **Sentry** | `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_DSN`, `SENTRY_AUTH_TOKEN` | Error tracking, tracing, replay, and build-time source map upload. |

---

## Project Structure

```text
.
├── app/
│   ├── (marketing)/             # Public marketing pages (/, /services, /work, /pricing,
│   │                            # /process, /about, /faq, /book, /booking-confirmed,
│   │                            # /contact, /thank-you, /privacy, /terms, /cookies)
│   ├── admin/                   # Staff portal entry (/admin), /admin/login, & Server Actions
│   ├── (admin)/                 # Additional staff routes (/staff)
│   ├── api/
│   │   ├── leads/contact/       # POST — Contact form submission
│   │   ├── leads/consultation/  # POST — Consultation qualification submission
│   │   ├── booking-status/      # GET  — Token-verified appointment status lookup
│   │   └── webhooks/calcom/     # POST — HMAC-verified Cal.com webhook receiver
│   ├── globals.css              # Tailwind v4 entry & design tokens
│   ├── global-error.tsx         # Sentry-wired global error boundary
│   └── layout.tsx               # Root layout, Geist fonts, metadata & robots config
├── components/
│   ├── admin/                   # AdminShell navigation & role-based chrome
│   ├── consent/                 # ConsentManager banner & preferences
│   ├── forms/                   # BookingFlow & ContactForm client components
│   ├── layout/                  # MarketingShell, SiteHeader, SiteFooter, PreviewBanner
│   ├── sections/                # FinalCta, ServiceCard
│   ├── ui/                      # Button, Badge, FaqAccordion
│   └── work/                    # WorkFilterGrid (client-side case study filtering)
├── lib/
│   ├── supabase/                # client.ts (browser), server.ts (SSR/public), admin.ts (service role)
│   ├── analytics.ts             # Consent-gated event helper
│   ├── attribution.ts           # UTM, referrer & landing path extraction
│   ├── auth.ts                  # Staff session lookup & RBAC guards (requireStaff, canManage*)
│   ├── booking.ts               # Cal.com payload normalization & DB correlation
│   ├── content.ts               # Cached Supabase content loaders with seed fallbacks
│   ├── email.ts                 # Resend & console email adapters
│   ├── env.ts                   # Typed environment & feature flag helpers
│   ├── pricing.ts               # Package price formatting helpers
│   ├── security.ts              # Rate limiter, booking refs, HMAC confirmation & webhook verification
│   ├── seed-data.ts             # Checked-in fallback content for local preview mode
│   ├── types.ts                 # Shared TypeScript domain types
│   └── validation.ts            # Zod schemas for forms & API payloads
├── supabase/
│   ├── migrations/0001_initial_schema.sql   # Full schema, triggers, RBAC helpers & RLS policies
│   └── seed.sql                             # Initial database seed data
├── proxy.ts                     # Next.js 16 request proxy (Supabase session refresh & /admin auth guard)
├── instrumentation.ts           # Next.js server/edge Sentry registration
├── instrumentation-client.ts    # Client-side Sentry init (Replay, Feedback, router transitions)
├── sentry.server.config.ts      # Server runtime Sentry config
└── sentry.edge.config.ts        # Edge runtime Sentry config
```

---

## Key Architecture Notes for Developers

### Next.js 16 Conventions
This project runs on **Next.js 16** with breaking changes compared to Next.js 14/15:
- **Request Proxy**: Auth/session interception lives in [`proxy.ts`](proxy.ts) (matching `/admin/:path*`), replacing `middleware.ts`.
- **Cache Components**: `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`. Content queries in `lib/content.ts` use `"use cache"`, `cacheLife("minutes")`, and `cacheTag(...)`, and admin Server Actions invalidate tags via `revalidateTag(tag, "max")`.
- Check `node_modules/next/dist/docs/` before relying on older Next.js patterns (see [`AGENTS.md`](AGENTS.md)).

### Supabase Clients (`lib/supabase/`)
Use the right client for each context:
- **`client.ts`**: Browser client for Client Components (e.g., `/admin/login`).
- **`server.ts`**:
  - `createServerSupabaseClient()` — Cookie-aware SSR client for authenticated Server Components & Server Actions (respects RLS for the signed-in staff user).
  - `createPublicSupabaseClient()` — Cookie-free anon client safe to use inside `"use cache"` functions for public reads.
- **`admin.ts`**: Service-role client (`SUPABASE_SERVICE_ROLE_KEY`) that bypasses RLS. **Server-only** — used exclusively in `app/api/` route handlers for public lead inserts, webhook correlation, and token-verified booking lookups.

### Database Schema & RBAC (`supabase/migrations/0001_initial_schema.sql`)
All 15 tables have Row-Level Security enabled:
- **Content**: `services`, `service_packages`, `testimonials`, `case_studies`, `case_study_services`, `faqs`, `team_members`, `site_settings`, `slug_redirects`, `media_assets` (publicly readable when `published` / active; writable by `admin` & `editor`, with `site_settings` restricted to `admin`).
- **CRM & Scheduling**: `leads`, `appointments`, `lead_activities`, `webhook_events` (no public access; writes happen server-side via service role; readable by `admin`, `sales_ops`, `viewer`; updatable by `admin` & `sales_ops`).
- **Staff**: `staff_profiles` linked 1:1 to `auth.users` with roles `admin`, `editor`, `sales_ops`, and `viewer`.
- **State Guard**: A PostgreSQL trigger (`appointments_transition_guard`) prevents stale webhooks from reopening cancelled or completed appointments.

### API Routes

| Endpoint | Method | Purpose & Safeguards |
|----------|--------|----------------------|
| `/api/leads/contact` | `POST` | Saves contact enquiries, logs `lead_activities`, sends internal & prospect emails. Rate-limited (8 req/min/IP), Zod-validated, honeypot & idempotency-key protected. |
| `/api/leads/consultation` | `POST` | Saves consultation qualification leads with the same safeguards; returns `bookingRef`, HMAC `confirmationToken`, and `bookingUrl`. |
| `/api/booking-status` | `GET` | Accepts `?ref=<bookingRef>&token=<confirmationToken>`, verifies the HMAC token, and returns appointment details/status for `/booking-confirmed`. |
| `/api/webhooks/calcom` | `POST` | Verifies `x-cal-signature-256` / `x-cal-signature` (HMAC-SHA256), deduplicates via `webhook_events`, and upserts linked `appointments` & `lead_activities`. |

### Admin Portal Status
`/admin` (overview), `/admin/login`, `/staff`, `AdminShell`, and the Server Actions in `app/admin/actions.ts` are implemented. Dedicated management sub-pages linked from `AdminShell` (`/admin/services`, `/admin/work`, `/admin/content`, `/admin/leads`, `/admin/appointments`, `/admin/settings`) are wired for navigation/actions and ready to be built out.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server on `http://localhost:3000` |
| `npm run build` | Build production bundle (uploads Sentry source maps when `SENTRY_AUTH_TOKEN` is set) |
| `npm run start` | Start production server from compiled build |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npx vitest` | Run Vitest (installed in `devDependencies`; no `test` script in `package.json` yet) |

---

## Related Documentation

- [`SENTRY GUIDE.md`](SENTRY%20GUIDE.md) — Step-by-step Sentry setup & feedback loop checklist
- [`GITHUB_ISSUES_GUIDE.md`](GITHUB_ISSUES_GUIDE.md) — Issue tracking & milestone workflow for contributors and agents
- [`AGENTS.md`](AGENTS.md) — Next.js 16 agent rules & local docs pointer

---

## License

Private and proprietary.
