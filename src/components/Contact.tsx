import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Send,
  Trees,
  Warehouse,
  HardHat,
  Leaf,
  Grid3x3,
  Layers,
  CheckCircle2,
  Clock,
  ThumbsUp,
  Loader2,
} from "lucide-react";
import { SiFacebook } from "react-icons/si";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const PHONE_CHARS_REGEX = /^[0-9+()\-\s]+$/;

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .regex(PHONE_CHARS_REGEX, "Phone number can only contain digits, spaces, and + ( ) -")
    .refine((value) => {
      const digitCount = value.replace(/\D/g, "").length;
      return digitCount >= 8 && digitCount <= 15;
    }, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().max(1000, "Message is too long").optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

async function submitContactForm(values: ContactFormValues) {
  // FormData (not a JSON body) so the browser sends this as a CORS "simple
  // request" — a JSON Content-Type triggers a preflight OPTIONS request,
  // which Web3Forms's API rejects outright, silently breaking the submit.
  const formData = new FormData();
  formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);
  formData.append("subject", `New quote request from ${values.name}`);
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined) formData.append(key, value);
  });

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: formData,
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? "Something went wrong sending your message.");
  }

  return result;
}

const services = [
  { label: "Landscaping", value: "landscaping", icon: Trees },
  { label: "Pergola", value: "pergola", icon: Warehouse },
  { label: "Concreting", value: "concreting", icon: HardHat },
  { label: "Maintenance & Care", value: "maintenance", icon: Leaf },
  { label: "Decking", value: "decking", icon: Grid3x3 },
  { label: "Wall Cladding", value: "wall-cladding", icon: Layers },
];

const trustPoints = [
  { icon: CheckCircle2, text: "Free, no-obligation quotes" },
  { icon: Clock, text: "Same-day response, most days" },
  { icon: ThumbsUp, text: "5-star rated across Melbourne" },
];

export function Contact() {
  const honeypotRef = useRef<HTMLInputElement>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", phone: "", service: "", message: "" },
  });

  const selectedService = form.watch("service");

  const contactMutation = useMutation({
    mutationFn: submitContactForm,
  });

  function onSubmit(values: ContactFormValues) {
    if (honeypotRef.current?.checked) {
      form.reset();
      return;
    }

    contactMutation.mutate(values, {
      onSuccess: () => {
        form.reset();
        toast.success("Thanks! We've received your request and will be in touch soon.");
      },
      onError: (error) => {
        toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again or call us directly.");
      },
    });
  }

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left — dark CTA panel */}
          <motion.div
            className="w-full lg:w-5/12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="rounded-3xl p-8 h-full flex flex-col justify-between"
              style={{
                background:
                  "linear-gradient(145deg, hsl(140,42%,22%) 0%, hsl(140,38%,17%) 100%)",
              }}
            >
              {/* Top — headline + trust */}
              <div>
                <span className="inline-block text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase mb-5">
                  Free Quote · No Obligation
                </span>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 leading-tight">
                  Let's build something
                  <br />
                  you'll love.
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  Ben gets back to every enquiry personally — usually within the
                  same day. No call centres, no runaround.
                </p>

                <ul className="space-y-3 mb-8">
                  {trustPoints.map(({ icon: Icon, text }) => (
                    <li
                      key={text}
                      className="flex items-center gap-3 text-sm text-white/75"
                    >
                      <Icon
                        className="w-4 h-4 text-accent shrink-0"
                        strokeWidth={2}
                      />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom — contact links */}
              <div className="space-y-2 border-t border-white/10 pt-6">
                <a
                  href="tel:0448095523"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 group-hover:bg-primary flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-0.5">
                      Call Ben direct
                    </p>
                    <p className="text-xl font-bold text-white tracking-tight">
                      0448 095 523
                    </p>
                  </div>
                </a>

                <div
                  className="flex items-center gap-4 p-4 rounded-2xl border border-white/5"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-white/60" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-0.5">
                      Service Area
                    </p>
                    <p className="text-sm font-semibold text-white/75">
                      Melbourne & Surrounding Suburbs
                    </p>
                  </div>
                </div>

                <a
                  href="https://www.facebook.com/BenProjectHomeImprovements"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-white/15 transition-all duration-300 group"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 group-hover:bg-[#1877F2] flex items-center justify-center shrink-0 transition-colors duration-300">
                    <SiFacebook className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-0.5">
                      Follow our work
                    </p>
                    <p className="text-sm font-semibold text-white/75">
                      Ben Project on Facebook
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="w-full lg:w-7/12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-border/60 h-full">
              <h4 className="text-2xl font-serif font-bold text-foreground mb-7">
                Request a Free Quote
              </h4>

              <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                {/* Name + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(
                    [
                      {
                        id: "name",
                        label: "Your Name",
                        type: "text",
                        placeholder: "Patrick Mac",
                      },
                      {
                        id: "phone",
                        label: "Phone Number",
                        type: "tel",
                        placeholder: "0400 000 000",
                      },
                    ] as const
                  ).map(({ id, label, type, placeholder }) => (
                    <div key={id} className="flex flex-col gap-1.5">
                      <label
                        htmlFor={id}
                        className="text-xs font-bold uppercase tracking-widest text-muted-foreground"
                      >
                        {label}
                      </label>
                      <input
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        className="w-full h-12 rounded-xl border border-border bg-muted/40 px-4 text-sm text-foreground outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:bg-white placeholder:text-muted-foreground/50"
                        {...form.register(id)}
                      />
                      {form.formState.errors[id] && (
                        <p className="text-xs font-medium text-destructive">
                          {form.formState.errors[id]?.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Service selector */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Service Required
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {services.map(({ label, value, icon: Icon }) => {
                      const active = selectedService === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            form.setValue("service", active ? "" : value, {
                              shouldValidate: true,
                            })
                          }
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
                  </div>
                  {form.formState.errors.service && (
                    <p className="text-xs font-medium text-destructive mt-2">
                      {form.formState.errors.service.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-bold uppercase tracking-widest text-muted-foreground"
                  >
                    Project Details
                  </label>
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
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={contactMutation.isPending}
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
