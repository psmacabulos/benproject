# Step 7 — Full local test pass

This step assumes steps 3–6 are all done. Before deploying, run through this
checklist against your local dev server (`npm run dev`) — no new code in this
step, just verification.

## Checklist

- [ ] **Empty submit** — click "Send Message" with everything blank. You
      should see red validation messages under Name, Phone, and the service
      buttons, and **no** request should appear in DevTools → Network.
- [ ] **Partial submit** — fill in only Name, leave Phone empty. Only the
      Phone error should remain.
- [ ] **Invalid-but-present values** — e.g. a 1-character name. Should still
      be rejected (schema requires `min(2)`).
- [ ] **Valid submit** — fill in Name, Phone, pick a service, optionally add
      a message. Submit and confirm:
      - the button shows "Sending..." with a spinning icon briefly,
      - a green success toast appears,
      - the form clears afterward,
      - the request to `api.web3forms.com/submit` in the Network tab shows
        `"success": true` in its response,
      - an email actually arrives at admin@benproject.com.au (check spam
        folder too, especially on Web3Forms's free/shared sending domain).
- [ ] **Error path** — temporarily set `VITE_WEB3FORMS_KEY` in `.env.local`
      to an obviously wrong value, restart `npm run dev`, submit a valid
      form, and confirm you get a red error toast instead of a silent
      failure. **Restore the real key and restart the dev server again
      afterward** — easy to forget this step.
- [ ] **Honeypot** — check the hidden `botcheck` checkbox via DevTools and
      submit; confirm nothing is sent and the form just resets quietly.
- [ ] **Double-click protection** — click submit twice rapidly on a valid
      form; confirm only one request goes out (button should be disabled
      after the first click).
- [ ] `npm run typecheck` passes with no errors.
- [ ] `npm run build` completes successfully (this also verifies
      `import.meta.env.VITE_WEB3FORMS_KEY` doesn't produce any build-time
      errors).

If everything above checks out, move on to
[`08-deploy-to-vercel.md`](./08-deploy-to-vercel.md).
