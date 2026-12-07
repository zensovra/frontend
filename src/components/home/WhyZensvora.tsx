import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import whyImg from "@/assets/industries (13).png";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { benefits } from "@/data/site";

export function WhyZensvora() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink text-ink-foreground">
      <div aria-hidden className="tech-grid-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-[1440px] lg:grid-cols-12">
        <div className="relative min-h-[420px] lg:col-span-5">
          <div className="clip-slant-left absolute inset-0 overflow-hidden">
            <motion.img
              style={{ y, scale: 1.2 }}
              src={whyImg}
              alt="Connected infrastructure"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-8 left-5 md:left-10">
            <p className="tech-label text-ink-foreground/70">
              Visibility
              <br />
              Structure
              <br />
              <span className="text-signal">Control</span>
            </p>
          </div>
        </div>

        <div className="px-5 py-20 md:px-10 lg:col-span-7 lg:py-32 lg:pl-16">
          <SectionLabel index="05" label="Our approach" tone="light" />
          <SplitHeading
            className="display-lg mt-8"
            lines={["Visibility.", "Structure.", <span className="text-signal">Control.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg leading-relaxed text-ink-foreground/60">
              Zensvora replaces scattered spreadsheets and disconnected tools with one dependable
              operational record, so teams can act with context and accountability.
            </p>
          </Reveal>

          <Stagger className="mt-14 grid gap-px bg-line-dark sm:grid-cols-2" stagger={0.07}>
            {benefits.map((b, i) => (
              <StaggerItem key={b.title} className="group relative bg-ink p-6">
                <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-700 group-hover:scale-x-100" />
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-signal">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-foreground/55">{b.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
