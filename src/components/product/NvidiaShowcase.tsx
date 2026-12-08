import { motion } from "framer-motion";
import { Cpu, Database, Eye, Gauge, Layers3, Server } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";

const directions = [
  {
    icon: Cpu,
    name: "JetPack SDK · Jetson",
    role: "On-site edge",
    text: "A possible low-power Jetson gateway foundation for local telemetry intake, timestamp alignment and initial anomaly screening near connected equipment.",
  },
  {
    icon: Eye,
    name: "Metropolis · DeepStream",
    role: "Multi-stream intake",
    text: "A future GPU-accelerated path for bringing continuous sensor and optical monitoring streams into consistent event records for review.",
  },
  {
    icon: Database,
    name: "RAPIDS · cuDF · cuML",
    role: "Data & model work",
    text: "cuDF could normalize readings, validate units such as vibration mm/s and aggregate history; cuML could support anomaly detection and severity-model training.",
  },
  {
    icon: Gauge,
    name: "CUDA Toolkit",
    role: "Parallel computing",
    text: "A low-level foundation for future GPU kernels for high-frequency filtering, time-drift correction and vectorized threshold calculations.",
  },
  {
    icon: Server,
    name: "Triton Inference Server",
    role: "Model serving",
    text: "A possible serving layer for concurrent, multi-framework model workloads and dynamic batching across central infrastructure and edge gateways.",
  },
  {
    icon: Layers3,
    name: "Scale with the workload",
    role: "Architecture direction",
    text: "The intent is to add acceleration where it makes a measurable difference, while keeping operational review and reporting connected.",
  },
];

export function NvidiaShowcase() {
  return (
    <section id="showcase" className="relative border-t border-line bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="05" label="Technology direction" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "GPU scale,",
                <span className="text-steel">when the work calls for it.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="leading-relaxed text-ink/70">
              The NVIDIA ecosystem below is a considered direction for future edge processing,
              accelerated analytics and model operations. It is a roadmap reference; these SDKs, GPU
              pipelines and trained models are not represented as current Sentinel integrations.
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {directions.map((item, i) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="group border border-line bg-secondary p-6 transition-colors duration-300 hover:border-ink/45 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-5">
                <span className="flex h-11 w-11 items-center justify-center bg-ink text-ink-foreground">
                  <item.icon className="h-5 w-5 text-signal" />
                </span>
                <span className="tech-label border border-dashed border-signal/60 px-2 py-1 text-signal">
                  Future direction
                </span>
              </div>
              <p className="tech-label mt-8 text-muted-foreground">{item.role}</p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                {item.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
