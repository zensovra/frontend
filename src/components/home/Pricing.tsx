import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { plans } from "@/data/site";
import { cn } from "@/lib/utils";

export const PLAN_EVENT = "zensvora:plan";

export function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-line bg-secondary py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="06" label="Flexible plans" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "One infrastructure.",
                <span className="text-steel">Different possibilities.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="leading-relaxed text-ink/70">
              Zensvora offers adaptable subscription plans that accommodate your device networks,
              operational workflows, and infrastructure management requirements as your organization
              evolves.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative flex flex-col p-8 md:p-10",
                p.featured
                  ? "bg-ink text-ink-foreground shadow-card lg:-my-6 lg:py-16"
                  : "border border-line bg-paper",
              )}
            >
              {p.featured && (
                <span className="tech-label absolute right-0 top-0 bg-signal px-3 py-1.5 text-signal-foreground">
                  Recommended
                </span>
              )}
              <p
                className={cn(
                  "font-mono text-xs uppercase",
                  p.featured ? "text-signal" : "text-muted-foreground",
                )}
              >
                {String(i + 1).padStart(2, "0")} / {p.name}
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold uppercase tracking-tight">
                {p.name}
              </h3>
              <p
                className={cn(
                  "mt-3 text-sm",
                  p.featured ? "text-ink-foreground/60" : "text-muted-foreground",
                )}
              >
                {p.tagline}
              </p>
              <div
                className={cn(
                  "mt-8 border-y py-6",
                  p.featured ? "border-line-dark" : "border-line",
                )}
              >
                <p className="font-display text-2xl font-semibold">{p.price}</p>
                {p.priceNote && (
                  <p
                    className={cn(
                      "tech-label mt-1",
                      p.featured ? "text-ink-foreground/50" : "text-muted-foreground",
                    )}
                  >
                    {p.priceNote}
                  </p>
                )}
              </div>
              <ul className="mt-8 flex-1 space-y-3.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                    <span className={p.featured ? "text-ink-foreground/85" : "text-ink/80"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <p
                className={cn(
                  "tech-label mt-6",
                  p.featured ? "text-ink-foreground/50" : "text-muted-foreground",
                )}
              >
                {p.footerNote}
              </p>
              <Button
                asChild
                variant={p.featured ? "signal" : "outline"}
                size="lg"
                className="mt-10 w-full justify-between"
              >
                <Link
                  to="/"
                  hash="contact"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent(PLAN_EVENT, { detail: `${p.name} plan inquiry` }),
                    )
                  }
                >
                  {p.cta} <ArrowUpRight />
                </Link>
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
