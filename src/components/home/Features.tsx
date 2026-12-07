import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRef } from "react";

import intelImg from "@/assets/operational intel.png";
import { CountUp, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { features, type Feature } from "@/data/site";
import { cn } from "@/lib/utils";
import { AnomalyVisual, BarsVisual, SignalVisual, WorkflowVisual } from "./FeatureVisuals";

const stats = [
  { n: 6, label: "Platform capabilities" },
  { n: 4, label: "Workflow stages" },
  { n: 6, label: "Industries served" },
  { n: 3, label: "Flexible plans" },
];

const layout = [
  "lg:col-span-7 lg:row-span-2 min-h-[460px]",
  "lg:col-span-5 min-h-[300px]",
  "lg:col-span-5 min-h-[300px]",
  "lg:col-span-4 min-h-[320px]",
  "lg:col-span-4 min-h-[320px]",
  "lg:col-span-4 min-h-[320px]",
];

function FeatureCard({ f, className }: { f: Feature; className: string }) {
  const dark = f.visual === "signal" || f.visual === "bars";
  if (f.image) {
    return (
      <article
        className={cn(
          "group relative flex flex-col justify-end overflow-hidden bg-ink p-7 text-ink-foreground",
          className,
        )}
      >
        <img
          src={f.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-70 grayscale transition-all duration-[1.2s] ease-out group-hover:scale-105 group-hover:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute left-7 right-7 top-7 flex items-center justify-between">
          <span className="font-mono text-xs text-ink-foreground/70">{f.no}</span>
          <Plus className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90 group-hover:text-signal" />
        </div>
        <div className="relative">
          <f.icon className="h-5 w-5 text-signal" />
          <h3 className="mt-4 max-w-sm font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
            {f.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-foreground/70">{f.text}</p>
        </div>
      </article>
    );
  }
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden p-7 transition-colors duration-500",
        dark ? "bg-ink-soft text-ink-foreground" : "border border-line bg-card hover:border-ink/40",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("font-mono text-xs", dark ? "text-ink-foreground/60" : "text-muted-foreground")}>
          {f.no}
        </span>
        <ArrowUpRight
          className={cn(
            "h-5 w-5 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal",
          )}
        />
      </div>
      <div className="my-6 h-24 flex-1">
        {f.visual === "signal" && <SignalVisual />}
        {f.visual === "anomaly" && <AnomalyVisual />}
        {f.visual === "workflow" && <WorkflowVisual />}
        {f.visual === "bars" && <BarsVisual />}
      </div>
      <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">{f.title}</h3>
      <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-ink-foreground/60" : "text-muted-foreground")}>
        {f.text}
      </p>
    </article>
  );
}

export function Features() {
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const imgX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="features" className="relative pb-24 md:pb-36">
      {/* dark precision band */}
      <div ref={bandRef} className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
          <div className="relative z-10 px-5 py-16 md:px-10 lg:col-span-4 lg:py-24">
            <SectionLabel index="02" label="Platform capabilities" tone="light" />
            <SplitHeading
              className="display-lg mt-8"
              lines={["Precision", "in every", <span>connection<span className="text-signal">.</span></span>]}
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xs text-sm leading-relaxed text-ink-foreground/60">
                Advanced structure. Human expertise. Real-world operations — organized into six
                connected capabilities.
              </p>
            </Reveal>
          </div>

          <div className="relative min-h-[320px] lg:col-span-5">
            <motion.img
              style={{ x: imgX, scale: 1.15 }}
              src={intelImg}
              alt="Operational intelligence"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink" />
            {/* crosshair */}
            <motion.div
              className="absolute left-[24%] top-[44%]"
              initial={{ opacity: 0, scale: 1.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative h-16 w-16 border border-signal/80">
                <span className="absolute -left-6 top-1/2 h-px w-4 bg-signal" />
                <span className="absolute -right-6 top-1/2 h-px w-4 bg-signal" />
                <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 animate-blink rounded-full bg-signal" />
              </div>
              <p className="tech-label mt-3 text-ink-foreground/70">
                45.676° N
                <br />
                122.673° W
              </p>
            </motion.div>
          </div>

          <div className="relative z-10 border-line-dark px-5 py-12 md:px-10 lg:col-span-3 lg:border-l lg:py-24">
            <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {stats.map((s) => (
                <li key={s.label} className="border-b border-line-dark py-5">
                  <p className="font-display text-4xl font-semibold tracking-tight">
                    <CountUp to={s.n} />
                    <span className="text-signal">+</span>
                  </p>
                  <p className="mt-1 text-sm text-ink-foreground/60">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* capability grid */}
      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h3 className="display-md max-w-xl">
            Six capabilities. <span className="text-steel">One structured workspace.</span>
          </h3>
          <p className="tech-label max-w-xs text-muted-foreground">
            Everything your team needs to organize connected assets and investigate the unusual.
          </p>
        </div>
        <Stagger className="grid gap-4 lg:grid-cols-12" stagger={0.08}>
          {features.map((f, i) => (
            <StaggerItem key={f.no} className={cn("flex", layout[i])}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="flex w-full"
              >
                <FeatureCard f={f} className="w-full" />
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
