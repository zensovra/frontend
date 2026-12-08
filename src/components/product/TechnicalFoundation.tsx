import { Activity, Boxes, ClipboardCheck, FileBarChart, TriangleAlert } from "lucide-react";

import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";

const capabilities = [
  {
    icon: Boxes,
    title: "A dependable asset picture",
    text: "Keep devices, sensors, gateways and infrastructure assets organized with the details your team needs to recognize and manage them.",
  },
  {
    icon: Activity,
    title: "Sensor history with context",
    text: "Keep readings connected to their source, timestamp and measurement unit so past observations remain useful and understandable.",
  },
  {
    icon: TriangleAlert,
    title: "Anomalies that can be followed through",
    text: "Bring severity, affected assets and investigation status into a clear case record instead of leaving unusual activity in scattered notes.",
  },
  {
    icon: ClipboardCheck,
    title: "A visible path to resolution",
    text: "Assign ownership, capture investigation notes and response actions, then track progress through a recorded outcome.",
  },
  {
    icon: FileBarChart,
    title: "A history teams can review",
    text: "Use operational summaries and structured reports to look back across device activity, investigations and recorded outcomes.",
  },
];

export function TechnicalFoundation() {
  return (
    <section id="sentinel-capabilities" className="relative py-24 md:py-36">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="01" label="The Sentinel workspace" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "A clearer view",
                <span className="text-steel">of connected operations.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="max-w-xl leading-relaxed text-ink/70">
              When asset lists, sensor logs and follow-up work live in different places, the story
              behind an event gets hard to see. Sentinel brings the working record together so
              people can understand what happened, who is handling it and what comes next.
            </p>
          </Reveal>
        </div>

        <Stagger
          className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5"
          stagger={0.06}
        >
          {capabilities.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem
              key={title}
              className="group relative min-h-[270px] bg-paper p-6 transition-colors duration-500 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-signal" />
                <span className="font-mono text-xs text-ink/35">0{i + 1}</span>
              </div>
              <h3 className="mt-12 font-display text-xl font-semibold leading-tight tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
