# Step 8 — Deploy and verify in production

Final step. This assumes step 7's local checklist is fully green.

## 1. Add the environment variable to Vercel

`.env.local` only exists on your machine — Vercel doesn't read it. The
deployed site needs its own copy of the key:

- [ ] In the Vercel dashboard, open this project → **Settings** →
      **Environment Variables**.
- [ ] Add `VITE_WEB3FORMS_KEY` with the same value from your local
      `.env.local`, scoped to at least **Production** and **Preview**.
- [ ] Save. (If a deployment is already mid-build, it won't pick this up —
      only builds that start *after* saving will have it.)

## 2. Deploy a preview

- [ ] Push your branch / open a PR so Vercel generates a **preview**
      deployment (don't test directly against production first).
- [ ] Open the preview URL and re-run the key checks from step 7's checklist
      against it: empty-submit validation, a real valid submission, and
      confirm the email lands at admin@benproject.com.au.

## 3. Promote to production

- [ ] Once the preview checks out, merge / promote as you normally would for
      this repo.
- [ ] Do **one more** real test submission against the live production URL
      to be certain the production environment variable is actually wired up
      (it's a separate value from Preview even though you set both in step 1
      — worth confirming rather than assuming).

## Done

At this point the contact form is fully live: validated client-side,
submitted to Web3Forms, arriving in Ben's inbox, with basic bot filtering and
clear success/error feedback for whoever's filling it out.

One loose end noted back in `docs/contact-form-plan.md`: the `/api` proxy in
`vite.config.ts` (pointing at `localhost:3001`) was never used by this
feature and is a harmless leftover from the original Replit export — nothing
to do about it now, just flagging it stays true.
