# Plan: Wiring Up the Contact Form

**Status:** Decision finalized — **Web3Forms** (2026-08-03). Steps 1–2 done.
This is a step-by-step guide for you to follow — Claude did not implement any
of this, by request. Update the checkboxes as you go.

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
- [ ] **3. Client-side validation** — detailed walkthrough:
      [`contact-form/03-client-side-validation.md`](./contact-form/03-client-side-validation.md)
- [ ] **4. Wire the submit handler to Web3Forms** — detailed walkthrough:
      [`contact-form/04-wire-submit-handler.md`](./contact-form/04-wire-submit-handler.md)
- [ ] **5. Loading state + success/error toasts** — detailed walkthrough:
      [`contact-form/05-submission-feedback.md`](./contact-form/05-submission-feedback.md)
- [ ] **6. Spam protection (honeypot)** — detailed walkthrough:
      [`contact-form/06-spam-protection.md`](./contact-form/06-spam-protection.md)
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
