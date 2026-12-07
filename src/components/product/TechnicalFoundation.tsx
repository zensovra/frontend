import { motion } from "framer-motion";
import { CheckCircle2, Layers, Monitor, Sparkles } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { cn } from "@/lib/utils";

const layers = [
  {
    icon: Monitor,
    name: "Presentation Layer",
    status: "Implemented",
    text: "The web interface where teams browse device registries, review sensor records and manage anomaly investigations.",
    showcase: false,
  },
  {
    icon: Layers,
    name: "Application and Data Layer",
    status: "Implemented",
    text: "Business logic, structured storage and workflows for devices, sensor readings, anomalies, users and reports.",
    showcase: false,
  },
  {
    icon: Sparkles,
    name: "Technical Technology Showcase",
    status: "Showcase only",
    text: "A presentation of edge AI and GPU-accelerated technologies relevant to the future of connected infrastructure. Not integrated.",
    showcase: true,
  },
];

export function TechnicalFoundation() {
  return (
    <section className="relative py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="01" label="Technical foundation" />
          <SplitHeading className="display-lg mt-8" lines={["Three layers.", <span className="text-steel">One clear line.</span>]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md leading-relaxed text-ink/70">
              We draw a clear distinction between what the Zensvora application does today and the
              technologies we present as part of its broader technical positioning.
            </p>
            <div className="mt-10 flex flex-wrap gap-6 text-sm">
              <span className="flex items-center gap-2"><span className="h-3 w-3 bg-ink" /> Implemented</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 border border-dashed border-signal" /> Showcase</span>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <div className="flex flex-col-reverse gap-4">
            {layers.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative p-7 transition-transform duration-500 hover:-translate-y-1",
                  l.showcase
                    ? "border border-dashed border-signal bg-paper"
                    : i === 0
                      ? "bg-ink-soft text-ink-foreground"
                      : "bg-ink text-ink-foreground",
                )}
                style={{ marginLeft: `${i * 6}%` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <l.icon className="h-5 w-5 text-signal" />
                    <h3 className="font-display text-xl font-semibold tracking-tight">{l.name}</h3>
                  </div>
                  <span
                    className={cn(
                      "tech-label flex shrink-0 items-center gap-1.5",
                      l.showcase ? "text-signal" : "text-ink-foreground/60",
                    )}
                  >
                    {!l.showcase && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {l.status}
                  </span>
                </div>
                <p className={cn("mt-4 text-sm leading-relaxed", l.showcase ? "text-muted-foreground" : "text-ink-foreground/60")}>
                  {l.text}
                </p>
                <span className="absolute bottom-3 right-4 font-mono text-[0.6rem] opacity-40">L{i + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
