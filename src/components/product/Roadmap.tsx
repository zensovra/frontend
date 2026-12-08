import { ArrowRight, CheckCircle2, CircleDashed, Cpu, Database, Workflow } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";

const stages = [
  {
    icon: CheckCircle2,
    status: "In the product today",
    title: "Build the operational record",
    text: "Organize connected assets, maintain sensor readings, record anomalies and coordinate investigations with ownership, notes, status and reports.",
    tag: "Current foundation",
    current: true,
  },
  {
    icon: Workflow,
    status: "Future direction",
    title: "Prepare richer event streams",
    text: "Progress toward consistent, time-aligned event records that can bring telemetry and optical observations into a more unified operational picture.",
    tag: "Ingestion & normalization",
  },
  {
    icon: Cpu,
    status: "Future direction",
    title: "Move selected work to the edge",
    text: "Explore Jetson and JetPack for local screening near equipment, so appropriate workloads can respond close to the source when connectivity or latency matters.",
    tag: "Jetson · JetPack · DeepStream",
  },
  {
    icon: Database,
    status: "Future direction",
    title: "Train, validate and serve at scale",
    text: "Evaluate GPU-accelerated sensor preparation and model training with RAPIDS, then consider CUDA optimization and Triton serving as scale and evidence justify them.",
    tag: "RAPIDS · cuDF · cuML · CUDA · Triton",
  },
];

export function Roadmap() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-secondary py-24 md:py-36">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="04" label="A considered product roadmap" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "Useful today.",
                <span className="text-steel">Ready to grow with the signal.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="leading-relaxed text-ink/70">
              Sentinel starts with the operational discipline teams need now. Future acceleration
              should follow real data, validated use cases and the scale of the work—not technology
              for its own sake.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-3 lg:grid-cols-4">
          {stages.map((stage, i) => (
            <li key={stage.title} className="relative border border-line bg-paper p-6">
              {i < stages.length - 1 && (
                <ArrowRight
                  aria-hidden
                  className="absolute -right-3 top-8 z-10 hidden h-6 w-6 bg-secondary p-1 text-signal lg:block"
                />
              )}
              <div className="flex items-center justify-between">
                <stage.icon
                  className={stage.current ? "h-5 w-5 text-signal" : "h-5 w-5 text-steel"}
                />
                <span className="font-mono text-xs text-ink/35">0{i + 1}</span>
              </div>
              <p
                className={`tech-label mt-8 flex items-center gap-2 ${stage.current ? "text-signal" : "text-muted-foreground"}`}
              >
                {!stage.current && <CircleDashed className="h-3.5 w-3.5" />}
                {stage.status}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight tracking-tight">
                {stage.title}
              </h3>
              <p className="mt-3 min-h-[112px] text-sm leading-relaxed text-muted-foreground">
                {stage.text}
              </p>
              <p className="tech-label mt-6 border-t border-line pt-4 text-ink/50">{stage.tag}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
