import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { workflow } from "@/data/site";

export function Architecture() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-secondary py-24 md:py-36">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="02" label="A practical day-to-day flow" />
            <SplitHeading
              className="display-lg mt-8"
              lines={["From asset", <span className="text-steel">to accountable action.</span>]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="leading-relaxed text-ink/70">
              Sentinel keeps each step connected. Teams can move from knowing what is deployed to
              understanding a concern, coordinating a response and learning from the record left
              behind.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {workflow.map((step, i) => (
            <motion.li
              key={step.no}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex min-h-[330px] flex-col overflow-hidden bg-ink text-ink-foreground"
            >
              <img
                src={step.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-35 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
              <div className="relative flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="tech-label text-signal">Step {step.no}</span>
                  {i < workflow.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-ink-foreground/40" />
                  )}
                </div>
                <div className="mt-auto">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-foreground/65">{step.text}</p>
                  <span className="tech-label mt-6 inline-flex items-center gap-2 border border-ink-foreground/20 bg-ink/35 px-2.5 py-1 text-ink-foreground/55">
                    <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
                    {step.tag}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
