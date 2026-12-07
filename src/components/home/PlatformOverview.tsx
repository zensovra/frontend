import { motion, useScroll, useTransform } from "framer-motion";
import { Boxes, ClipboardCheck, FileStack } from "lucide-react";
import { useRef } from "react";

import platformImg from "@/assets/platform overview.png";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";

const highlights = [
  {
    icon: Boxes,
    title: "Centralized Device Visibility",
    text: "One registry for every device, sensor and gateway across sites.",
  },
  {
    icon: FileStack,
    title: "Structured Operational Records",
    text: "Readings, events and maintenance notes kept in consistent formats.",
  },
  {
    icon: ClipboardCheck,
    title: "Coordinated Anomaly Investigations",
    text: "Severity, ownership and actions tracked from report to resolution.",
  },
];

export function PlatformOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="overview" className="relative py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div ref={ref} className="relative lg:col-span-5">
          <div className="clip-notch relative aspect-[4/5] overflow-hidden bg-ink">
            <motion.img
              style={{ y, scale: 1.18 }}
              src={platformImg}
              alt="Zensvora platform overview"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {/* scanning beam */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="h-1/3 w-full animate-scan bg-gradient-to-b from-transparent via-signal/15 to-transparent" />
            </div>
            <div className="tech-label absolute bottom-5 left-5 text-ink-foreground/80">
              SNS-VIB-221
              <br />
              <span className="text-ink-foreground/50">Pipe line · Bay 04</span>
            </div>
          </div>
          {/* corner brackets */}
          <span className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-signal" />
          <span className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-signal" />
          <Reveal
            delay={0.2}
            className="absolute -bottom-10 right-6 hidden w-56 bg-paper p-5 shadow-card md:block lg:-right-10"
          >
            <p className="tech-label text-muted-foreground">Record structure</p>
            <ul className="mt-3 space-y-2 font-mono text-xs">
              <li className="flex justify-between"><span>device_ref</span><span className="text-signal">DEV-0142</span></li>
              <li className="flex justify-between"><span>value</span><span>4.82</span></li>
              <li className="flex justify-between"><span>unit</span><span>mm/s</span></li>
              <li className="flex justify-between"><span>recorded_at</span><span>09:41</span></li>
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <SectionLabel index="01" label="Platform overview" />
          <SplitHeading
            className="display-lg mt-8"
            lines={["Connected systems.", <span className="text-steel">Clearer intelligence.</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl leading-relaxed text-ink/70">
              Most organizations manage device inventories, sensor readings, operational events and
              maintenance information across disconnected spreadsheets, tools and inboxes. When
              something unusual happens, the context is scattered.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/70">
              Zensvora brings it together: a centralized environment for organizing connected
              assets, maintaining operational records and coordinating anomaly investigations.
            </p>
          </Reveal>

          <Stagger className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-3">
            {highlights.map((h, i) => (
              <StaggerItem key={h.title} className="group bg-paper p-6 transition-colors duration-500 hover:bg-ink hover:text-ink-foreground">
                <div className="flex items-center justify-between">
                  <h.icon className="h-5 w-5 text-signal" />
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-ink-foreground/50">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-lg font-semibold leading-tight tracking-tight">
                  {h.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground group-hover:text-ink-foreground/60">
                  {h.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
