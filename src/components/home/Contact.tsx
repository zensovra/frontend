import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { SplitHeading } from "@/components/site/motion";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { PLAN_EVENT } from "./Pricing";

const fieldClass =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-[0.95rem] text-ink placeholder:text-ink/35 transition-colors focus:border-signal focus:outline-none";

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="tech-label text-muted-foreground">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 block text-xs text-destructive"
            role="alert"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

export function Contact() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", subject: "", message: "" },
  });

  useEffect(() => {
    const onPlan = (e: Event) => {
      setSentTo(null);
      setValue("subject", (e as CustomEvent<string>).detail);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, [setValue]);

  const onSubmit = async (values: ContactValues) => {
    // Integration point: send `values` to your CRM or email service here.
    await new Promise((r) => setTimeout(r, 700));
    setSentTo(values.name.split(" ")[0] ?? values.name);
    toast.success("Inquiry received", { description: "Thanks — we'll be in touch soon." });
    reset();
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        <div className="relative overflow-hidden bg-signal px-5 py-20 text-signal-foreground md:px-10 lg:col-span-5 lg:py-28 lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
          <div aria-hidden className="tech-grid-dark absolute inset-0 opacity-40" />
          <div className="relative">
            <div className="tech-label flex items-center gap-4 text-signal-foreground/80">
              <span>/ 10</span>
              <span className="h-px w-10 bg-signal-foreground" />
              <span>Start a conversation</span>
            </div>
            <SplitHeading
              className="display-lg mt-8"
              lines={["Every device has a story.", "Let's make sense of it."]}
            />
            <p className="mt-8 max-w-sm leading-relaxed text-signal-foreground/85">
              From individual sensors to complex industrial environments, understanding connected
              infrastructure starts with having the right information in the right place. Tell us
              what your operations involve, what needs attention, and where better device visibility
              could make a difference.
            </p>
            <p className="tech-label mt-12 text-signal-foreground/70">Reach our team</p>
            <ul className="mt-4 space-y-5 text-sm">
              <li className="flex items-center gap-4">
                <Mail className="h-4 w-4" /> hello@zensvora.net
              </li>
            </ul>
          </div>
          {/* animated signal arcs */}
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="absolute -bottom-16 -right-10 h-72 w-72 opacity-40"
          >
            {[30, 55, 80].map((r, i) => (
              <motion.circle
                key={r}
                cx="200"
                cy="200"
                r={r}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
              />
            ))}
          </svg>
        </div>

        <div className="px-5 py-20 md:px-10 lg:col-span-7 lg:py-28 lg:pl-16">
          <AnimatePresence mode="wait">
            {sentTo ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex h-full flex-col justify-center"
              >
                <CheckCircle2 className="h-10 w-10 text-signal" />
                <h3 className="display-md mt-6">Thank you, {sentTo}.</h3>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                  Your inquiry has been received. Our team will get back to you shortly.
                </p>
                <Button
                  variant="outline"
                  className="mt-10 self-start"
                  onClick={() => setSentTo(null)}
                >
                  Send another inquiry
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="grid gap-8 sm:grid-cols-2"
              >
                <div className="tech-label flex items-center gap-4 text-muted-foreground sm:col-span-2">
                  <span className="text-signal">/ Project enquiry</span>
                  <span className="h-px w-10 bg-signal" />
                </div>
                <h3 className="display-md mt-2 sm:col-span-2">What are you looking to connect?</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:col-span-2">
                  Every infrastructure environment comes with its own requirements. Whether you're
                  organizing device networks, maintaining sensor records, or bringing greater
                  structure to anomaly investigations, we'd like to hear about your plans.
                </p>
                <Field label="Your name *" error={errors.name?.message}>
                  <input
                    {...register("name")}
                    className={fieldClass}
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </Field>
                <Field label="Work email *" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    className={fieldClass}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </Field>
                <Field label="Company / organization" error={errors.company?.message}>
                  <input
                    {...register("company")}
                    className={fieldClass}
                    placeholder="Organization"
                    autoComplete="organization"
                  />
                </Field>
                <Field label="Enquiry subject *" error={errors.subject?.message}>
                  <input
                    {...register("subject")}
                    className={fieldClass}
                    placeholder="Enquiry subject"
                  />
                </Field>
                <Field
                  label="Tell us about your project *"
                  error={errors.message?.message}
                  className="sm:col-span-2"
                >
                  <textarea
                    {...register("message")}
                    rows={5}
                    className={cn(fieldClass, "resize-none")}
                    placeholder="Tell us about your devices, sensors and project goals"
                  />
                </Field>
                <div className="flex flex-wrap items-center justify-between gap-6 sm:col-span-2">
                  <p className="tech-label text-muted-foreground">
                    Fields marked with an asterisk are required.
                  </p>
                  <Button type="submit" variant="ink" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Sending…" : "SEND YOUR ENQUIRY"} <ArrowUpRight />
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
