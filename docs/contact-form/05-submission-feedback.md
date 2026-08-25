# Step 5 — Loading state and success/error toasts

This step assumes [`04-wire-submit-handler.md`](./04-wire-submit-handler.md)
is done — the form now actually sends data to Web3Forms, but silently. Right
now, if you click submit, nothing visibly happens until you go check your
email or the Network tab. This step makes the button show it's working, and
pops a toast telling the person whether it worked.

## The concept: `sonner`

`sonner` is a small toast-notification library — it's already installed and
already rendered once, globally, via `<Toaster />` in `App.tsx`. Because it's
global, any component in the app can trigger a toast just by calling
`toast(...)` — you don't need to render anything extra in `Contact.tsx`
itself, just call the function.

## Where you're working

Still `src/components/Contact.tsx`.

## 1. Add the imports

**Find:**

```tsx
import { useMutation } from "@tanstack/react-query";
```

**Add two more imports right after it:**

```tsx
import { toast } from "sonner";
import { Loader2 } from "lucide-react"; // spinner icon
```

`Loader2` is part of the same `lucide-react` icon set the rest of the file
already imports icons from (`Phone`, `MapPin`, `Send`, etc.) — it's a circular
arc icon that looks like a spinner once you spin it with CSS.

## 2. Add success/error toasts to the mutation

**Find** (as left after step 4):

```tsx
  function onSubmit(values: ContactFormValues) {
    contactMutation.mutate(values, {
      onSuccess: () => {
        form.reset(); // clears all fields back to defaultValues
      },
    });
  }
```

**Replace with:**

```tsx
  function onSubmit(values: ContactFormValues) {
    contactMutation.mutate(values, {
      onSuccess: () => {
        form.reset(); // clears all fields back to defaultValues
        toast.success("Thanks! We've received your request and will be in touch soon.");
      },
      onError: (error) => {
        // `error` is whatever was thrown inside submitContactForm (step 4) —
        // its `.message` is the human-readable reason it failed.
        toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again or call us directly.");
      },
    });
  }
```

## 3. Show a loading state on the submit button

**Find:**

```tsx
{/* Submit */}
<button
  type="submit"
  className="w-full h-14 flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 active:scale-[0.98] text-white text-base font-bold rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
>
  <Send className="w-4 h-4" />
  Send Message
</button>
```

**Replace with:**

```tsx
{/* Submit */}
<button
  type="submit"
  disabled={contactMutation.isPending} // prevents double-submitting while a request is in flight
  className="w-full h-14 flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 active:scale-[0.98] text-white text-base font-bold rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
>
  {contactMutation.isPending ? (
    <>
      <Loader2 className="w-4 h-4 animate-spin" />
      Sending...
    </>
  ) : (
    <>
      <Send className="w-4 h-4" />
      Send Message
    </>
  )}
</button>
```

`contactMutation.isPending` is `true` from the moment `.mutate()` is called
until either `onSuccess` or `onError` fires — react-hook-form/TanStack Query
update it for you, you're just reading it. `animate-spin` is a Tailwind
utility class that spins the icon continuously via CSS.

## Checking your work

1. `npm run dev`, fill in the form, and submit. You should see:
   - the button switch to "Sending..." with a spinning icon and go slightly
     transparent (from `disabled:opacity-60`),
   - a green success toast pop up once the email is confirmed sent,
   - the form fields clear back to empty.
2. Test the error path by temporarily breaking it on purpose — e.g. change
   `VITE_WEB3FORMS_KEY` in `.env.local` to a bogus value, restart `npm run
   dev`, submit, and confirm you get a red error toast instead. **Put the
   real key back afterward.**
3. Try clicking submit twice quickly — the second click shouldn't fire a
   second request while the button is disabled.

Next: [`06-spam-protection.md`](./06-spam-protection.md) — adding a honeypot
field so bots filling out the form automatically get silently rejected.
