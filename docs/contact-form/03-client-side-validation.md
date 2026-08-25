# Step 3 — Client-side validation with react-hook-form + zod

Goal for this step: stop the form from being submittable when required fields
are empty, and show the person a clear message about what's missing. No
network request yet — that's step 4. By the end of this step, submitting the
form will just `console.log` the validated values so you can see it working
in the browser console.

## The concepts, explained

**Zod** is a schema library. You describe the *shape* your data should have
(e.g. "name is a string, at least 2 characters"), and zod checks a value
against that description and tells you exactly what's wrong if it doesn't
match. Think of it as a very precise, reusable `if` statement generator.

**react-hook-form** manages the form's state for you — what's typed in each
field, which fields have been touched, which fields currently have errors —
without you writing a `useState` per input. It works by "registering" your
`<input>` elements, which hands react-hook-form direct control over reading
their values.

**`@hookform/resolvers/zod`** is the small adapter that lets react-hook-form
use a zod schema as its validation rulebook, instead of you writing validation
functions by hand.

All three packages are already installed in this repo (`zod`,
`react-hook-form`, `@hookform/resolvers`) — nothing new to add to
`package.json`.

## Where you're working

Everything below happens in `src/components/Contact.tsx`.

## 1. Update the imports

**Find** this block near the top of the file:

```tsx
import { motion } from "framer-motion";
import { Phone, MapPin, Send, Trees, Warehouse, HardHat, Leaf, Grid3x3, Layers, CheckCircle2, Clock, ThumbsUp } from "lucide-react";
import { SiFacebook } from "react-icons/si";
import { useState } from "react";
```

**Replace it with:**

```tsx
import { motion } from "framer-motion";
import { Phone, MapPin, Send, Trees, Warehouse, HardHat, Leaf, Grid3x3, Layers, CheckCircle2, Clock, ThumbsUp } from "lucide-react";
import { SiFacebook } from "react-icons/si";
import { useForm } from "react-hook-form";       // manages form state + validation
import { zodResolver } from "@hookform/resolvers/zod"; // bridges zod <-> react-hook-form
import { z } from "zod";                          // the schema builder
```

Notice `useState` is gone — we won't need it anymore. The service-selector
state (`selectedService`) is going to live inside react-hook-form instead of
its own separate `useState`, so there's only one source of truth for the
form's data.

## 2. Define the validation schema

**Add this just below the imports, above `const services = [...]`:**

```tsx
// Describes exactly what a "valid" submission looks like.
// zod checks values against this and generates the error messages below
// automatically when something doesn't match.
const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().min(8, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().max(1000, "Message is too long").optional(),
});

// TypeScript type derived automatically from the schema above — so the
// "shape" of your form data is defined once (in the schema) and reused
// everywhere else as a type, instead of writing an interface by hand too.
type ContactFormValues = z.infer<typeof contactFormSchema>;
```

A quick read of that schema: `name` and `phone` are required strings with a
minimum length; `service` just needs to be non-empty (it'll hold whichever
service button was clicked); `message` is optional but capped at 1000
characters. `.trim()` strips leading/trailing whitespace before checking, so
someone typing just spaces into "Name" still gets rejected.

## 3. Replace the `useState` line with `useForm`

**Find:**

```tsx
export function Contact() {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
```

**Replace with:**

```tsx
export function Contact() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema), // validate using the schema above
    defaultValues: { name: "", phone: "", service: "", message: "" },
  });

  // Read the currently-selected service straight from the form state,
  // instead of keeping a second, separate piece of state for it.
  const selectedService = form.watch("service");

  // Placeholder for now — step 4 replaces this with the real Web3Forms request.
  function onSubmit(values: ContactFormValues) {
    console.log("Form is valid, values:", values);
  }

  return (
```

`form.watch("service")` re-renders the component whenever the `service`
field's value changes, giving you back the current value — it's what lets
the existing "which button is highlighted" logic keep working without its
own `useState`.

## 4. Hook the `<form>` tag up to react-hook-form

**Find:**

```tsx
<form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
```

**Replace with:**

```tsx
<form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
```

`form.handleSubmit` is a wrapper: it runs validation first, and only calls
your `onSubmit` function if every field passes. If something's invalid, it
stops the submission and populates `form.formState.errors` instead — which
is what we'll display next.

## 5. Wire up the Name / Phone inputs

**Find** the whole "Name + Phone" block:

```tsx
{/* Name + Phone */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {[
    { id: "name",  label: "Your Name",    type: "text", placeholder: "Patrick Mac" },
    { id: "phone", label: "Phone Number", type: "tel",  placeholder: "0400 000 000" },
  ].map(({ id, label, type, placeholder }) => (
    <div key={id} className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full h-12 rounded-xl border border-border bg-muted/40 px-4 text-sm text-foreground outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:bg-white placeholder:text-muted-foreground/50"
      />
    </div>
  ))}
</div>
```

**Replace with:**

```tsx
{/* Name + Phone */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {(
    [
      { id: "name",  label: "Your Name",    type: "text", placeholder: "Patrick Mac" },
      { id: "phone", label: "Phone Number", type: "tel",  placeholder: "0400 000 000" },
    ] as const // <- keeps "name"/"phone" typed as exact values, not just `string`,
               //    which is what lets form.register(id) type-check below
  ).map(({ id, label, type, placeholder }) => (
    <div key={id} className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full h-12 rounded-xl border border-border bg-muted/40 px-4 text-sm text-foreground outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:bg-white placeholder:text-muted-foreground/50"
        {...form.register(id)} // hands control of this input's value to react-hook-form
      />
      {/* Show this field's error message, if any, right underneath it */}
      {form.formState.errors[id] && (
        <p className="text-xs font-medium text-destructive">
          {form.formState.errors[id]?.message}
        </p>
      )}
    </div>
  ))}
</div>
```

`{...form.register(id)}` spreads several props onto the `<input>` at once —
`onChange`, `onBlur`, `name`, and a `ref`. That's the "registration": from
now on, react-hook-form reads this input's value directly via the ref rather
than you tracking it in state yourself.

## 6. Wire up the service selector

**Find:**

```tsx
{services.map(({ label, value, icon: Icon }) => {
  const active = selectedService === value;
  return (
    <button
      key={value}
      type="button"
      onClick={() => setSelectedService(active ? "" : value)}
      className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold transition-all duration-200 text-left ${
        active
          ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-[1.02]"
          : "bg-muted/40 border-border text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
      }`}
    >
      <Icon
        className={`w-4 h-4 shrink-0 ${active ? "text-white" : "text-muted-foreground"}`}
        strokeWidth={1.75}
      />
      <span className="leading-tight">{label}</span>
    </button>
  );
})}
```

Only the `onClick` line needs to change — **find:**

```tsx
      onClick={() => setSelectedService(active ? "" : value)}
```

**replace with:**

```tsx
      onClick={() =>
        // Write straight into react-hook-form's state, and re-validate
        // this field immediately so the "please select a service" error
        // clears as soon as one is picked.
        form.setValue("service", active ? "" : value, { shouldValidate: true })
      }
```

Then, just below the closing `</div>` of the service button grid, **find:**

```tsx
<input type="hidden" name="service" value={selectedService} />
```

and **delete that line entirely** — it was a manual stand-in for tracking the
selected service, and react-hook-form's `service` field now does that job.
In its place, **add an error message** right after the button grid's closing
`</div>`:

```tsx
{form.formState.errors.service && (
  <p className="text-xs font-medium text-destructive mt-2">
    {form.formState.errors.service.message}
  </p>
)}
```

## 7. Wire up the message textarea

**Find:**

```tsx
<textarea
  id="message"
  placeholder="Tell us a bit about what you need done..."
  rows={4}
  className="w-full rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-foreground outline-none resize-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:bg-white placeholder:text-muted-foreground/50"
/>
```

**Replace with:**

```tsx
<textarea
  id="message"
  placeholder="Tell us a bit about what you need done..."
  rows={4}
  className="w-full rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-foreground outline-none resize-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:bg-white placeholder:text-muted-foreground/50"
  {...form.register("message")}
/>
{form.formState.errors.message && (
  <p className="text-xs font-medium text-destructive">
    {form.formState.errors.message.message}
  </p>
)}
```

## Checking your work

1. `npm run typecheck` — should pass with no errors. If it complains about
   `form.register(id)`, double check the `as const` from step 5 is there.
2. `npm run dev`, scroll to the contact form, and click **Send Message**
   without typing anything. You should see red error text appear under
   Name, Phone, and the service buttons (message has no error since it's
   optional).
3. Fill in valid values, submit, and open your browser's dev tools console
   — you should see `Form is valid, values: {...}` logged with what you
   typed.

Once that's working, move on to
[`04-wire-submit-handler.md`](./04-wire-submit-handler.md) to actually send
the data to Web3Forms instead of just logging it.
