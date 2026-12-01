# Implementation Plan: Personal Trainer Booking Webapp (Full Backend + Dashboards + Public Booking UI)

This document outlines the step-by-step plan to build the public booking experience, PostgreSQL + Prisma backend, authentication, Stripe payments/packages/invoices, and Client & Trainer dashboards on top of the existing Next.js 16 (`16.4.6`), React 19, Tailwind CSS v4, and Sentry codebase.

---

## 1. Architecture & Tech Stack

- **Framework**: Next.js `16.4.6` (App Router, Server Components, Server Actions, Route Handlers)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`) + `lucide-react` icons
- **Database & ORM**: PostgreSQL (Supabase or Neon) + Prisma ORM (`prisma`, `@prisma/client`)
- **Authentication**: Auth.js v5 (`next-auth@beta`, `@auth/prisma-adapter`) with Email/Password (`bcryptjs`) + Google OAuth
- **Payments & Invoicing**: Stripe (`stripe`) — Checkout Sessions (one-time & package purchases), automated Stripe Invoices (`invoice_creation`), and Webhook fulfillment
- **Validation**: Zod (`zod`) for all API routes, Server Actions, and form inputs
- **Transactional Email**: Resend (`resend`) for booking confirmations, cancellations, reschedules, and reminders
- **Observability**: Sentry (`@sentry/nextjs`, already installed and configured)

> **Next.js 16 Implementation Note**: Before writing code in each phase, verify Next.js 16 conventions in `node_modules/next/dist/docs/` (per `AGENTS.md`), especially around `cacheComponents: true` in `next.config.ts`, async `params` / `searchParams` / `cookies()` / `headers()`, and request interception (`proxy.ts` vs `middleware.ts`).

---

## 2. Database Schema Design (`prisma/schema.prisma`)

Store all timestamps in **UTC** (`DateTime`) and store each user's IANA timezone (e.g., `America/Chicago`) for UI rendering.

### Enums
- `Role`: `CLIENT`, `TRAINER`, `ADMIN`
- `BookingStatus`: `PENDING_PAYMENT`, `CONFIRMED`, `CANCELLED`, `COMPLETED`, `NO_SHOW`
- `PaymentStatus`: `PENDING`, `PAID`, `FAILED`, `REFUNDED`
- `LocationType`: `IN_PERSON`, `VIRTUAL`

### Core Models
1. **`User`**
   - `id`, `name`, `email` (unique), `emailVerified`, `image`, `passwordHash` (nullable for OAuth users), `role` (`Role`, default `CLIENT`), `phone`, `timezone` (default `"America/Chicago"`), `createdAt`, `updatedAt`
   - Relations: `accounts`, `sessions`, `trainerProfile`, `clientBookings`, `clientPackages`, `payments`, `sessionNotesAuthored`
2. **`Account`, `Session`, `VerificationToken`**
   - Standard Auth.js v5 Prisma adapter models.
3. **`TrainerProfile`**
   - `id`, `userId` (unique FK → `User`), `slug` (unique), `headline`, `bio`, `specialties` (`String[]`), `certifications` (`String[]`), `defaultBufferMins` (default `15`), `minNoticeHours` (default `24`), `cancellationWindowHours` (default `24`), `isActive` (default `true`)
   - Relations: `sessionTypes`, `availabilityRules`, `availabilityOverrides`, `bookings`
4. **`SessionType`**
   - `id`, `trainerId` (FK → `TrainerProfile`), `name` (e.g., "1-on-1 Strength Training", "Initial Assessment"), `description`, `durationMins` (e.g., `60`), `priceCents`, `locationType` (`LocationType`), `isActive`
5. **`AvailabilityRule`** (recurring weekly schedule)
   - `id`, `trainerId` (FK → `TrainerProfile`), `dayOfWeek` (`0`–`6`), `startTime` (`"09:00"`), `endTime` (`"17:00"`), `isActive`
6. **`AvailabilityOverride`** (vacations, holidays, or extra open hours)
   - `id`, `trainerId` (FK → `TrainerProfile`), `date` (`DateTime` date-only), `isAvailable` (`Boolean`), `startTime` (nullable), `endTime` (nullable), `reason`
7. **`Package`** (purchasable session bundles)
   - `id`, `trainerId` (FK → `TrainerProfile`), `name` (e.g., "5-Session Pack", "10-Session Transformation"), `description`, `sessionCount`, `priceCents`, `validityDays` (nullable), `isActive`
8. **`ClientPackageCredit`** (purchased credits owned by a client)
   - `id`, `clientId` (FK → `User`), `packageId` (FK → `Package`), `totalCredits`, `remainingCredits`, `expiresAt` (nullable), `paymentId` (FK → `Payment`), `createdAt`
9. **`Booking`**
   - `id`, `clientId` (FK → `User`), `trainerId` (FK → `TrainerProfile`), `sessionTypeId` (FK → `SessionType`), `startTime` (`DateTime` UTC), `endTime` (`DateTime` UTC), `status` (`BookingStatus`), `locationType`, `meetingUrl` (nullable), `clientNotes`, `creditUsedId` (nullable FK → `ClientPackageCredit`), `paymentId` (nullable FK → `Payment`), `cancelledAt`, `cancellationReason`, `createdAt`, `updatedAt`
   - Indexes: `@@index([trainerId, startTime, endTime])`, `@@index([clientId, startTime])`
10. **`SessionNote`** (trainer notes & workout summary per session)
    - `id`, `bookingId` (unique FK → `Booking`), `trainerId` (FK → `User`), `privateNotes` (trainer-only), `sharedSummary` (visible to client), `createdAt`, `updatedAt`
11. **`Payment`** (Stripe payment & invoice tracking)
    - `id`, `userId` (FK → `User`), `stripeCheckoutSessionId` (unique), `stripePaymentIntentId` (nullable), `stripeInvoiceId` (nullable), `invoicePdfUrl` (nullable), `hostedInvoiceUrl` (nullable), `amountCents`, `currency` (default `"usd"`), `status` (`PaymentStatus`), `description`, `createdAt`

---

## 3. Step-by-Step Implementation Phases

### Phase 1: Dependencies, Environment & Database Setup
1. **Install packages**:
   - Runtime: `prisma`, `@prisma/client`, `next-auth@beta`, `@auth/prisma-adapter`, `bcryptjs`, `stripe`, `zod`, `resend`, `lucide-react`
   - Dev: `@types/bcryptjs`
2. **Environment variables (`.env.local` & `.env.example`)**:
   - `DATABASE_URL` (PostgreSQL connection string)
   - `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`
   - `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
   - `RESEND_API_KEY`, `EMAIL_FROM`
   - `NEXT_PUBLIC_APP_URL`
3. **Prisma setup**:
   - Initialize `prisma/schema.prisma` with all models above.
   - Create `lib/prisma.ts` (global singleton pattern for Next.js dev hot-reloading).
   - Run initial migration (`npx prisma migrate dev --name init`).
   - Create `prisma/seed.ts` to seed a sample Trainer account, `TrainerProfile`, `SessionType`s, `AvailabilityRule`s, `Package`s, and a sample Client account for local testing.

---

### Phase 2: Authentication & Role-Based Access Control (RBAC)
1. **Auth.js v5 configuration (`auth.ts` + `app/api/auth/[...nextauth]/route.ts`)**:
   - Configure `PrismaAdapter(prisma)`.
   - Enable `Google` provider and `Credentials` provider (email + password verified with `bcryptjs`).
   - Use JWT session strategy (or database sessions) and augment `jwt` + `session` callbacks to include `user.id`, `user.role`, and `user.timezone`.
2. **Auth UI pages**:
   - `/login` — Email/password form + "Continue with Google" button + error handling.
   - `/register` — Client sign-up form (hashes password with `bcryptjs`, assigns `CLIENT` role, validates with Zod).
3. **Route protection & server helpers (`lib/auth-helpers.ts`)**:
   - `requireAuth()`: returns authenticated session or redirects to `/login`.
   - `requireRole(role: Role | Role[])`: enforces `CLIENT` or `TRAINER` access in Server Components, Server Actions, and API routes.
   - Protect `/dashboard/client/*` (requires `CLIENT` or `ADMIN`) and `/dashboard/trainer/*` (requires `TRAINER` or `ADMIN`), plus redirect `/dashboard` to the appropriate role dashboard.

---

### Phase 3: Core Booking Engine & Availability API
1. **Availability slot generator (`lib/availability.ts`)**:
   - Input: `trainerId`, `dateRange` (`from`, `to`), `sessionTypeId`.
   - Steps:
     1. Fetch `TrainerProfile` (`defaultBufferMins`, `minNoticeHours`), `SessionType` (`durationMins`), `AvailabilityRule`s, `AvailabilityOverride`s, and active `Booking`s (`CONFIRMED` or non-expired `PENDING_PAYMENT`) in the range.
     2. For each day in range, determine working windows (override takes precedence over weekly rule).
     3. Slice windows into candidate slots of `durationMins` (e.g., 30-min or 60-min steps).
     4. Filter out slots violating `minNoticeHours` or overlapping `[booking.startTime - buffer, booking.endTime + buffer]`.
   - Expose `GET /api/availability?trainerId=...&sessionTypeId=...&from=...&to=...`.
2. **Atomic booking & conflict prevention (`lib/bookings.ts`)**:
   - Wrap booking creation and rescheduling in `prisma.$transaction` with conflict re-verification (checking overlapping `Booking`s for the trainer) so two clients cannot double-book the same slot concurrently.
   - Support two booking paths:
     - **Using a Package Credit**: Atomically decrement `ClientPackageCredit.remainingCredits` (checking `remainingCredits > 0` and not expired) and create `Booking` with status `CONFIRMED`.
     - **Direct Pay-Per-Session**: Create `Booking` with status `PENDING_PAYMENT` (with a short hold window, e.g., 15 mins) and redirect to Stripe Checkout.
3. **Cancellation & Rescheduling (`POST /api/bookings/[id]/cancel`, `POST /api/bookings/[id]/reschedule`)**:
   - Verify ownership (`booking.clientId === user.id` or `booking.trainer.userId === user.id`).
   - Enforce `cancellationWindowHours`: if cancelled inside the window by a client, mark cancelled without automatic credit refund (or warn user in UI before confirming); if outside the window and paid via credit, atomically restore `+1` credit.
   - Rescheduling re-runs availability conflict check and updates `startTime` / `endTime`.

---

### Phase 4: Stripe Payments, Session Packages & Automated Invoices
1. **Stripe client (`lib/stripe.ts`)**:
   - Initialize `Stripe` SDK with API version pinned.
2. **Checkout Session endpoint (`POST /api/checkout`)**:
   - Accepts either `{ type: "booking", bookingId }` or `{ type: "package", packageId }`.
   - Creates a Stripe Checkout Session with:
     - `customer_email` (or `stripeCustomerId` stored on `User`)
     - `invoice_creation: { enabled: true }` so Stripe automatically generates a downloadable PDF invoice and hosted invoice URL on payment.
     - `metadata`: `{ userId, type, bookingId | packageId }`
   - Creates a `PENDING` `Payment` record in Postgres.
3. **Webhook handler (`POST /api/webhooks/stripe`)**:
   - Verify signature using `stripe.webhooks.constructEvent` and `STRIPE_WEBHOOK_SECRET`.
   - Handle `checkout.session.completed`:
     - Idempotency check (skip if `Payment` is already `PAID`).
     - Update `Payment` to `PAID` with `stripePaymentIntentId` and `stripeInvoiceId`.
     - If `type === "booking"`: update `Booking.status` to `CONFIRMED` and send confirmation email.
     - If `type === "package"`: create `ClientPackageCredit` with `totalCredits = package.sessionCount`, `remainingCredits = package.sessionCount`, and `expiresAt`.
   - Handle `invoice.paid` / `invoice.finalized`:
     - Store `invoicePdfUrl` and `hostedInvoiceUrl` on `Payment` so clients can download invoices directly from their dashboard.
   - Handle `charge.refunded`:
     - Update `Payment.status` to `REFUNDED`.
4. **Cleanup stale `PENDING_PAYMENT` bookings**:
   - Ignore `PENDING_PAYMENT` bookings older than 15 minutes during slot availability checks (and optionally mark them `CANCELLED` via a lightweight cron/cleanup helper).

---

### Phase 5: Public Booking Pages (Frontend)
1. **Landing Page (`app/page.tsx`)**:
   - Replace the default Next.js starter with a modern Personal Trainer landing page:
     - Hero section with primary CTA ("Book a Session" / "View Packages").
     - Trainer bio/credentials, specialties, and transformation highlights.
     - Session types & package pricing cards.
     - FAQ & footer with login/dashboard links.
2. **Trainer Profile & Live Schedule (`app/trainers/[slug]/page.tsx` or `/book`)**:
   - Display trainer details, session types, and interactive date/time slot picker backed by `GET /api/availability`.
3. **Booking Checkout Flow (`app/book/page.tsx` & `app/book/success/page.tsx`)**:
   - Step 1: Select Session Type (In-person vs Virtual, duration, price).
   - Step 2: Pick Date & Time slot (rendered in client's local timezone).
   - Step 3: Enter fitness goals/notes & choose payment method (Apply existing Package Credit OR Pay via Stripe Checkout).
   - Step 4: `/book/success` — Confirmation screen with session details, calendar `.ics` download, and link to Client Dashboard.

---

### Phase 6: Client Dashboard (`app/dashboard/client`)
1. **Layout & Navigation (`app/dashboard/client/layout.tsx`)**:
   - Sidebar/top-nav with Overview, Upcoming & Past Sessions, Packages & Credits, Billing & Invoices, Profile/Timezone.
2. **Overview & Upcoming Sessions**:
   - Next session countdown card (with virtual meeting link if applicable).
   - Quick "Book New Session" CTA.
   - Upcoming sessions list with **Reschedule** modal (slot picker) and **Cancel** modal (showing cancellation policy & whether credit will be refunded).
3. **Session History & Trainer Notes**:
   - Past sessions list showing `COMPLETED` / `CANCELLED` / `NO_SHOW` status and any `sharedSummary` notes written by the trainer.
4. **Packages & Credits**:
   - Active credit balance cards (e.g., "3 of 5 sessions remaining", expiration date).
   - One-click "Buy Package" cards triggering `POST /api/checkout`.
5. **Billing & Invoices**:
   - Table of all `Payment`s with status, date, amount, and direct links to Stripe `hostedInvoiceUrl` / `invoicePdfUrl`.

---

### Phase 7: Trainer Dashboard (`app/dashboard/trainer`)
1. **Layout & Navigation (`app/dashboard/trainer/layout.tsx`)**:
   - Sidebar/top-nav with Schedule, Availability, Clients, Earnings & Payments, Profile/Session Types.
2. **Schedule & Session Management**:
   - Day/Week agenda view of upcoming and past bookings.
   - Actions per booking: Mark `COMPLETED`, Mark `NO_SHOW`, Cancel (with automatic credit refund if applicable), and add/edit `SessionNote` (`privateNotes` + `sharedSummary`).
3. **Availability Manager**:
   - Weekly recurring hours editor (`AvailabilityRule` CRUD: toggle days, set start/end times).
   - Date overrides editor (`AvailabilityOverride` CRUD: block off vacation days or add custom hours).
   - Buffer time, minimum notice, and cancellation window settings.
4. **Client Roster**:
   - Searchable list of clients with total sessions completed, active package credits, and click-through to a client detail view (booking history + trainer notes).
5. **Earnings & Analytics**:
   - Summary cards: Monthly revenue, sessions completed this week/month, active package sales, and recent `Payment` records.

---

### Phase 8: Transactional Emails, Observability & Testing
1. **Email Notifications (`lib/email.ts` via Resend)**:
   - Booking confirmation email (with `.ics` calendar attachment or details).
   - Booking cancelled / rescheduled notification (sent to both client and trainer).
   - Package purchase confirmation.
   - Optional 24-hour session reminder cron endpoint (`GET /api/cron/reminders` protected by `CRON_SECRET`).
2. **Sentry Observability**:
   - Capture exceptions in `POST /api/webhooks/stripe`, `POST /api/checkout`, and booking transactions with `Sentry.captureException` and structured context (`bookingId`, `userId`).
3. **Testing & Verification Plan**:
   - **Unit tests**: Availability slot generation (timezone boundaries, buffer times, overrides, min notice) and cancellation window logic.
   - **Integration tests**: Atomic booking conflict prevention (concurrent booking attempts for the same slot), Stripe webhook idempotency and credit granting.
   - **End-to-End / Manual QA**:
     - Register client → book session via Stripe test card → verify webhook confirms booking & generates invoice URL.
     - Purchase 5-session package → book using credit → cancel outside window → verify credit restored.
     - Trainer updates availability override → verify blocked slot disappears from `/book`.
     - Run `npm run build` and `npm run lint` with zero TypeScript or ESLint errors.
