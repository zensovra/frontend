import { motion } from "framer-motion";
import { Database, FolderArchive, Monitor, Server, Cpu, ClipboardList } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { cn } from "@/lib/utils";

function Node({
  icon: Icon,
  title,
  sub,
  tone = "light",
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  sub: string;
  tone?: "light" | "dark";
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay }}
      className={cn(
        "relative flex items-center gap-4 p-5",
        tone === "dark" ? "bg-ink text-ink-foreground" : "border border-ink/80 bg-paper",
      )}
    >
      <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center", tone === "dark" ? "bg-signal text-signal-foreground" : "bg-ink text-ink-foreground")}>
        <Icon className="h-4 w-4" />
      </span>
      <span>
        <span className="block font-display font-semibold tracking-tight">{title}</span>
        <span className={cn("tech-label mt-1 block", tone === "dark" ? "text-ink-foreground/50" : "text-muted-foreground")}>
          {sub}
        </span>
      </span>
      <span className="absolute -left-1 -top-1 h-2 w-2 bg-signal" />
    </motion.div>
  );
}

/** Vertical connector with a travelling data packet. */
function Connector({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto h-14 w-px", className)} aria-hidden>
      <svg className="absolute inset-0 h-full w-px overflow-visible">
        <line x1="0" y1="0" x2="0" y2="100%" className="animate-dash stroke-ink/50" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
      <motion.span
        className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-signal"
        animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function Architecture() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index="03" label="Application architecture" />
          <SplitHeading className="display-lg mt-8" lines={["How the", "platform is", <span className="text-steel">built.</span>]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-sm leading-relaxed text-ink/70">
              A conceptual view of the Zensvora application: a web frontend, a PHP/Laravel
              backend, relational storage and file storage supporting device records and
              investigation workflows.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto max-w-sm">
              <Node icon={Monitor} title="Frontend presentation" sub="Web interface" />
            </div>
            <Connector />
            <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
              <Node icon={Cpu} title="Device & sensor records" sub="Module" delay={0.15} />
              <div className="hidden h-px w-8 animate-dash border-t border-dashed border-ink/50 md:block" />
              <Node icon={Server} title="PHP / Laravel backend" sub="Application layer" tone="dark" delay={0.1} />
              <div className="hidden h-px w-8 border-t border-dashed border-ink/50 md:block" />
              <Node icon={ClipboardList} title="Anomaly investigation & reporting" sub="Workflows" delay={0.2} />
            </div>
            <Connector />
            <div className="grid gap-4 sm:grid-cols-2">
              <Node icon={Database} title="SQL database" sub="Structured records" delay={0.25} />
              <Node icon={FolderArchive} title="File & object storage" sub="Attachments · reports" delay={0.3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
