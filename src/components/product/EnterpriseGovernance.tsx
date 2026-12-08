import { motion } from "framer-motion";
import { Check } from "lucide-react";

import { SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { benefits } from "@/data/site";

export function EnterpriseGovernance() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-36">
      <div aria-hidden className="tech-grid-dark absolute inset-0 opacity-55" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="03" label="What changes for your team" tone="light" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "Less searching.",
                <span className="text-ink-foreground/45">More confident follow-through.</span>,
              ]}
            />
          </div>
          <p className="max-w-xl leading-relaxed text-ink-foreground/60 lg:col-span-4 lg:col-start-9 lg:self-end">
            Sentinel brings the everyday context around connected infrastructure into view, helping
            operations teams spend less time piecing together records and more time making the next
            response clear.
          </p>
        </div>
        <ul className="mt-16 grid gap-x-10 gap-y-0 border-t border-line-dark sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="border-b border-line-dark py-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-signal/70 text-signal">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight">{item.title}</h3>
              </div>
              <p className="mt-3 pl-10 text-sm leading-relaxed text-ink-foreground/55">
                {item.text}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
