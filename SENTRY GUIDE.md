# Sentry Setup Guide (Error Reporting & Feedback Loops)

Short, step-by-step checklist to set up Sentry for error tracking, user feedback loops, and GitHub Issue linking.

---

## 1. Create Account & Project
1. Sign up at [sentry.io](https://sentry.io) and create an **Organization** (e.g., `website-dc`).
2. Click **Create Project**, select your framework (e.g., **React**, **Next.js**, or **Browser JavaScript**), and name it (e.g., `website-dc`).
3. Copy your **DSN** from **Project Settings → Client Keys (DSN)**.

## 2. Environment Variables (Local & Hosting)
Add your keys to `.env.local` (never commit secrets to Git):
```env
# Public DSN used by the client/app SDK
SENTRY_DSN=https://<key>@<org>.ingest.sentry.io/<project-id>

# Optional: needed for uploading source maps during builds
SENTRY_AUTH_TOKEN=<your-auth-token>
SENTRY_ORG=<your-org-slug>
SENTRY_PROJECT=<your-project-slug>
```

## 3. Install & Initialize SDK
1. Run the Sentry wizard (recommended for Next.js/React/Vite) or install `@sentry/browser` / `@sentry/nextjs`:
   ```bash
   npx @sentry/wizard@latest -i nextjs
   ```
   *(Replace `nextjs` with your framework, or install `@sentry/react` / `@sentry/browser` manually.)*
2. Set `environment` (`development` / `production`) and a reasonable `tracesSampleRate` (e.g., `0.1` in production).

## 4. Enable Feedback Loops
1. **User Feedback Widget**: Enable `feedbackIntegration()` in `Sentry.init(...)` so users can submit bug reports with screenshots/context directly into Sentry.
2. **GitHub Integration**: In Sentry, go to **Settings → Integrations → GitHub** and connect `Jayahari-lab/Website-DC` to:
   - Link commits and PRs to Sentry releases.
   - Create or link **GitHub Issues** directly from Sentry error alerts.
3. **Alert Rules**: Set up an Alert (**Alerts → Create Alert**) for **New Issues** or **High-frequency errors** to notify you immediately.

## 5. Verify Setup
1. Trigger a test error or call `Sentry.captureMessage("Sentry setup test")` in dev.
2. Confirm the event appears in **Sentry → Issues** with a readable stack trace.
3. Submit a test report via the **User Feedback** widget and verify it appears under **User Feedback**.
