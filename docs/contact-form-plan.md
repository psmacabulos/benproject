# Plan: Wiring Up the Contact Form

**Status:** Steps 1–6 done (2026-08-26). Plan changed — Claude implemented
steps 3–6 directly instead of the hand-typed walkthrough, and verified the
result with an automated browser test (Playwright) against the real
Web3Forms endpoint. Two real bugs were found and fixed along the way; see
notes under each step below. Steps 7–8 (manual local pass, deploy) are still
yours to run through.

## Current state

`src/components/Contact.tsx` renders a full quote-request form (name, phone,
service selector, message) but the `<form onSubmit={(e) => e.preventDefault()}>`
handler does nothing else — no validation, no request, no feedback to the user.
None of the inputs are wired to state except the service selector.

## Decision: Web3Forms

Free tier is 250 submissions/month, genuinely serverless (nothing runs on your
Vercel account/bill), and Ben can upgrade his own Web3Forms account later if
inquiry volume grows — that cost stays on his side, decoupled from your
hosting.

Submissions land at **admin@benproject.com.au**.

## Steps

- [x] **1. Get a Web3Forms access key** — registered with
      admin@benproject.com.au.
- [x] **2. Store the access key** — `VITE_WEB3FORMS_KEY` set in `.env.local`
      (confirmed gitignored) and needs the matching value added to Vercel's
      env vars before deploying (see step 8's guide).
- [x] **3. Client-side validation** — implemented per
      [`contact-form/03-client-side-validation.md`](./contact-form/03-client-side-validation.md).
      Hit a bug not covered by the walkthrough: the installed
      `@hookform/resolvers@3.10.0` predates Zod v4 support and threw an
      uncaught exception instead of surfacing field errors (this repo already
      had `zod@^4.4.2` installed). Fixed by upgrading to
      `@hookform/resolvers@^5.9.1`, which explicitly supports Zod v4.
- [x] **4. Wire the submit handler to Web3Forms** — implemented per
      [`contact-form/04-wire-submit-handler.md`](./contact-form/04-wire-submit-handler.md),
      with one deviation: the walkthrough's JSON body
      (`Content-Type: application/json`) triggers a CORS preflight `OPTIONS`
      request, and Web3Forms's API rejects `OPTIONS` outright (403 "Use our
      API in client side..."), which silently breaks the submit in every
      browser. Switched the request body to `FormData` (Web3Forms's own
      recommended client-side pattern) — that's a CORS "simple request" and
      never triggers a preflight. Verified with a real submission
      (`success: true` from the API).
- [x] **5. Loading state + success/error toasts** — implemented per
      [`contact-form/05-submission-feedback.md`](./contact-form/05-submission-feedback.md),
      no changes needed.
- [x] **6. Spam protection (honeypot)** — implemented per
      [`contact-form/06-spam-protection.md`](./contact-form/06-spam-protection.md),
      no changes needed. Verified: checking the hidden `botcheck` field via
      DOM makes the form reset with no request sent.
- [ ] **7. Full local test pass** — checklist:
      [`contact-form/07-local-testing.md`](./contact-form/07-local-testing.md)
- [ ] **8. Deploy and verify in production** — checklist:
      [`contact-form/08-deploy-to-vercel.md`](./contact-form/08-deploy-to-vercel.md)

Each guide in `docs/contact-form/` explains the concepts involved before
showing code, and identifies the exact block in `Contact.tsx` to find and
what to change it to — meant to be typed by hand, not pasted, so the
explanations are deliberately generous.

## Leftover cleanup to consider

- The `/api` proxy in `vite.config.ts` (pointing at `localhost:3001`) is not
  used by this feature since Web3Forms is called directly from the browser.
  It's a harmless leftover from the Replit export either way — fine to leave
  for now, remove later if nothing ever uses it.
