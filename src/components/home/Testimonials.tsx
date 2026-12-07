import { Quote } from "lucide-react";

import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { testimonials } from "@/data/site";
import { cn } from "@/lib/utils";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-line bg-secondary py-24 md:py-36"
    >
      <div aria-hidden className="tech-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel index="09" label="Testimonials" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "Built around the needs",
                <span className="text-steel">of connected operations.</span>,
              ]}
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:self-end">
            <p className="leading-relaxed text-ink/70">
              Managing connected devices requires more than keeping an inventory. Teams need a clear
              understanding of device activity, sensor records, operational changes, and issues that
              require attention. Zensvora brings these elements together in one organized workspace.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-4 lg:grid-cols-3" stagger={0.12}>
          {testimonials.map((t, i) => (
            <StaggerItem key={t.name} className="h-full">
              <figure
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden border p-8 md:p-10",
                  t.featured
                    ? "border-ink bg-ink text-ink-foreground shadow-card"
                    : "border-line bg-paper",
                )}
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-700 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-signal" />
                  <span
                    className={cn(
                      "font-mono text-xs",
                      t.featured ? "text-ink-foreground/50" : "text-muted-foreground",
                    )}
                  >
                    0{i + 1} / {t.category}
                  </span>
                </div>

                <blockquote
                  className={cn(
                    "mt-8 flex-1 font-display text-lg leading-relaxed tracking-tight md:text-xl",
                    t.featured ? "text-ink-foreground" : "text-ink",
                  )}
                >
                  “{t.quote}”
                </blockquote>

                <figcaption
                  className={cn(
                    "mt-10 flex items-center gap-4 border-t pt-6",
                    t.featured ? "border-line-dark" : "border-line",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center border font-mono text-xs text-signal",
                      t.featured ? "border-line-dark bg-ink-soft" : "border-ink/20 bg-secondary",
                    )}
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-display text-sm font-semibold">{t.name}</span>
                    <span
                      className={cn(
                        "tech-label mt-1 block",
                        t.featured ? "text-ink-foreground/55" : "text-muted-foreground",
                      )}
                    >
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
