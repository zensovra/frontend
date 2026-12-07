import { motion, useScroll, useTransform } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { useRef } from "react";

import aboutImg from "@/assets/about.png";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";

const values = ["Precision", "Clarity", "Accountability", "Reliability."];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div ref={ref} className="relative lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_86%,78%_100%,0_100%)]">
            <motion.img
              style={{ y, scale: 1.2 }}
              src={aboutImg}
              alt="About Zensvora"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="tech-label absolute left-6 top-6 leading-relaxed text-ink-foreground">
            Bringing structure
            <br />
            to connected infrastructure
          </p>
          <Reveal
            delay={0.2}
            className="absolute -right-2 bottom-16 hidden bg-signal p-6 text-signal-foreground md:block lg:-right-10"
          >
            <p className="font-display text-5xl font-semibold leading-none">01</p>
            <p className="tech-label mt-3">
              Centralized
              <br />
              platform
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel index="07" label="About Zensvora" />
          <SplitHeading
            className="display-lg mt-8"
            lines={["Beyond connections.", <span className="text-steel">Built on clarity.</span>]}
          />
          <Reveal delay={0.1}>
            <h3 className="display-md mt-8 max-w-2xl">
              Bringing structure to connected infrastructure.
            </h3>
            <p className="mt-5 max-w-xl leading-relaxed text-ink/70">
              As connected devices become part of everyday business operations, managing their
              information and maintaining clear operational records becomes increasingly important.
            </p>
          </Reveal>

          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2">
            <StaggerItem className="border border-line p-6">
              <Target className="h-5 w-5 text-signal" />
              <h3 className="mt-6 font-display text-lg font-semibold">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                To make connected infrastructure easier to manage through organized device
                information, accessible operational records, and structured investigation processes.
              </p>
            </StaggerItem>
            <StaggerItem className="border border-line p-6">
              <Eye className="h-5 w-5 text-signal" />
              <h3 className="mt-6 font-display text-lg font-semibold">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                To create a more organized connected world where every device, operational record,
                and infrastructure event contributes to better-informed business decisions.
              </p>
            </StaggerItem>
          </Stagger>

          <Reveal className="mt-12">
            <p className="tech-label text-muted-foreground">Core values</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {values.map((v) => (
                <li
                  key={v}
                  className="border border-ink/70 px-3 py-1.5 text-sm transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
                >
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
