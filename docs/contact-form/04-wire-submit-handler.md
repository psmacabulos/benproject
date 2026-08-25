# Step 4 — Wire the submit handler to Web3Forms

This step assumes [`03-client-side-validation.md`](./03-client-side-validation.md)
is done — the form now validates and, on success, calls a placeholder
`onSubmit` that just does `console.log`. This step replaces that placeholder
with a real network request to Web3Forms.

## The concept: `useMutation`

Your app already uses **TanStack Query** (see `App.tsx` — it wraps everything
in a `<QueryClientProvider>`), but only for reading data so far (that's what
`useQuery` is for). For *sending* data — submitting a form, in our case — the
matching tool is **`useMutation`**.

You *could* just call `fetch` directly inside `onSubmit` and track
loading/error state yourself with `useState`. `useMutation` does that
bookkeeping for you: it exposes `isPending` (a request is in flight),
`isError`/`error`, and `isSuccess`, and gives you `onSuccess`/`onError`
callback hooks — which is exactly what we need for the loading spinner and
toast notifications in the next step.

## Where you're working

Still `src/components/Contact.tsx`.

## 1. Add the new imports

**Find** the import block (as left after step 3):

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
```

**Add one more import right after it:**

```tsx
import { useMutation } from "@tanstack/react-query";
```

## 2. Add a function that performs the actual request

**Add this below your `contactFormSchema`/`type ContactFormValues` block**,
above `const services = [...]`:

```tsx
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

// Takes the validated form values and sends them to Web3Forms.
// Web3Forms relays the submission as an email to whatever address
// the access key is registered to (admin@benproject.com.au).
async function submitContactForm(values: ContactFormValues) {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      // The access key from your .env.local — Vite replaces
      // import.meta.env.VITE_WEB3FORMS_KEY with the real value at build time.
      access_key: import.meta.env.VITE_WEB3FORMS_KEY,
      subject: `New quote request from ${values.name}`,
      ...values, // spreads name, phone, service, message into the body
    }),
  });

  const result = await response.json();

  // Web3Forms returns { success: true/false, message: "..." } —
  // even on an HTTP 200, success can still be false, so check both.
  if (!response.ok || !result.success) {
    throw new Error(result.message ?? "Something went wrong sending your message.");
  }

  return result;
}
```

Throwing an `Error` here is intentional and important: `useMutation` (added
next) treats a thrown error inside its function as a failed request and
routes it to `onError` — that's the mechanism the next step's error toast
hooks into.

## 3. Set up the mutation and replace the placeholder `onSubmit`

**Find** (as left after step 3):

```tsx
export function Contact() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", phone: "", service: "", message: "" },
  });

  const selectedService = form.watch("service");

  // Placeholder for now — step 4 replaces this with the real Web3Forms request.
  function onSubmit(values: ContactFormValues) {
    console.log("Form is valid, values:", values);
  }
```

**Replace with:**

```tsx
export function Contact() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", phone: "", service: "", message: "" },
  });

  const selectedService = form.watch("service");

  // `useMutation` wraps submitContactForm and tracks its status for us:
  // contactMutation.isPending / isSuccess / isError / error all update
  // automatically as the request goes out and comes back.
  const contactMutation = useMutation({
    mutationFn: submitContactForm,
  });

  function onSubmit(values: ContactFormValues) {
    contactMutation.mutate(values, {
      onSuccess: () => {
        form.reset(); // clears all fields back to defaultValues
      },
    });
  }
```

That's enough to actually send real submissions. Success/error *feedback* in
the UI (toast messages, a loading spinner on the button) is deliberately left
for the next step, so this step stays focused on just "does the request
work."

## Checking your work

1. Make sure `.env.local` (from step 2) has `VITE_WEB3FORMS_KEY` set, and
   **restart `npm run dev`** if it was already running — Vite only reads
   `.env.local` on startup, not while it's running.
2. Fill in the form with real-looking test data and submit.
3. Open your browser's DevTools → Network tab *before* submitting, then
   submit, and find the request to `api.web3forms.com/submit`. Check its
   response — you should see `"success": true`.
4. Check the inbox at admin@benproject.com.au (or wherever you registered
   the access key) for the email.
5. `npm run typecheck` should still pass.

If the response comes back with `"success": false`, the `message` field in
that response usually says exactly why (e.g. a bad access key) — that's also
what will show up in the error toast once step 5 is done.

Next: [`05-submission-feedback.md`](./05-submission-feedback.md) — showing a
loading state and success/error toasts instead of submitting silently.
