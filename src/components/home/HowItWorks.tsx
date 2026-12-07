import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { workflow } from "@/data/site";

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section className="relative overflow-hidden border-y border-line bg-secondary py-24 md:py-36">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="03" label="Operational workflow" />
            <SplitHeading
              className="display-lg mt-8"
              lines={["From connected assets", <span className="text-steel">to actionable insights.</span>]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="leading-relaxed text-ink/70">
              A clear four-stage path that turns scattered device information into organized,
              reviewable operational knowledge.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-20">
          {/* horizontal track (desktop) */}
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-ink/15 lg:block" />
          <motion.div
            className="absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-signal lg:block"
            style={{ scaleX: progress }}
          />
          {/* vertical track (mobile) */}
          <div className="absolute bottom-0 left-[27px] top-0 w-px bg-ink/15 lg:hidden" />
          <motion.div
            className="absolute bottom-0 left-[27px] top-0 w-px origin-top bg-signal lg:hidden"
            style={{ scaleY: progress }}
          />

          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {workflow.map((step, i) => (
              <motion.li
                key={step.no}
                className="relative pl-20 lg:pl-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute left-0 top-0 lg:relative">
                  <div className="relative flex h-14 w-14 items-center justify-center border border-ink bg-paper">
                    <img src={step.image} alt="" className="h-8 w-8 object-contain" />
                    <span className="absolute -right-1 -top-1 h-2.5 w-2.5 bg-signal" />
                  </div>
                </div>
                <div className="lg:mt-10">
                  <p className="font-mono text-xs text-signal">STEP {step.no}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  <p className="tech-label mt-6 inline-flex items-center gap-2 border border-line bg-paper px-2.5 py-1 text-muted-foreground">
                    <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
                    {step.tag}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
