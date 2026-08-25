# Step 6 — Basic spam protection (honeypot)

This step assumes [`05-submission-feedback.md`](./05-submission-feedback.md)
is done. Once a contact form's endpoint is public (which it has to be — it's
called straight from the browser), spam bots will eventually find and submit
it. A honeypot is the simplest, zero-friction defense: it doesn't ask real
visitors to do anything extra, so there's no captcha to solve and no UX cost.

## The concept: honeypot fields

A honeypot is a form field that's invisible to real people (hidden with CSS)
but visible to simple bots, which tend to fill in *every* field they find in
a form's HTML regardless of whether it's shown on screen. Web3Forms has a
specific convention for this: a checkbox named `botcheck`. If it comes back
checked, Web3Forms silently discards the submission on their end — you don't
even need to check it yourself, though we will anyway as a second layer.

This field deliberately stays **outside** the zod schema from step 3 — it's
not "real" form data, it's a trap, so it doesn't belong in
`ContactFormValues` or get validated. We'll read it directly with a plain
React ref instead.

## Where you're working

Still `src/components/Contact.tsx`.

## 1. Add a `useRef` import

**Find:**

```tsx
import { useForm } from "react-hook-form";
```

**Add `useRef` from React above it:**

```tsx
import { useRef } from "react";
import { useForm } from "react-hook-form";
```

## 2. Create the ref and read it on submit

**Find** (as left after step 5):

```tsx
export function Contact() {
  const form = useForm<ContactFormValues>({
```

**Add a line right above it:**

```tsx
export function Contact() {
  const honeypotRef = useRef<HTMLInputElement>(null);

  const form = useForm<ContactFormValues>({
```

**Find** the `submitContactForm` call inside `onSubmit`:

```tsx
  function onSubmit(values: ContactFormValues) {
    contactMutation.mutate(values, {
```

**Replace with:**

```tsx
  function onSubmit(values: ContactFormValues) {
    // A bot filled in the trap field — pretend to succeed without
    // sending anything, so the bot doesn't learn its submission failed.
    if (honeypotRef.current?.checked) {
      form.reset();
      return;
    }

    contactMutation.mutate(values, {
```

## 3. Include `botcheck` in the request body

**Find** (inside `submitContactForm`, from step 4):

```tsx
async function submitContactForm(values: ContactFormValues) {
```

This function only receives `values` (the validated fields), so it has no
way to know about the honeypot — that's fine, because a checked honeypot
never reaches this function at all (step 2 returns early before
`contactMutation.mutate` is even called). No change needed here; this section
is just explaining why.

## 4. Render the hidden checkbox

**Find** the closing `</form>` tag:

```tsx
              </form>
```

**Add the honeypot input just above it:**

```tsx
              {/* Honeypot — invisible to real users, catches simple bots.
                  Web3Forms's own convention: a checkbox named "botcheck". */}
              <input
                type="checkbox"
                name="botcheck"
                ref={honeypotRef}
                className="hidden"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />
              </form>
```

`tabIndex={-1}` keeps it from being reachable by pressing Tab, and
`autoComplete="off"` stops browsers from auto-filling it for a real user.

## Checking your work

1. `npm run dev`, submit the form normally (leave the invisible checkbox
   alone, which you can't interact with anyway) — it should work exactly as
   before.
2. To simulate a bot catching this field: temporarily open your browser's
   DevTools, find the hidden checkbox in the Elements panel, and check it
   manually, then submit. You should see the form quietly reset with **no**
   toast and **no** network request — confirm the Network tab shows nothing
   went to `api.web3forms.com`.
3. `npm run typecheck` should still pass.

Next: [`07-local-testing.md`](./07-local-testing.md) for a full run-through
before you deploy.
