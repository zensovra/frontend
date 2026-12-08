import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Radio, ShieldCheck, Signal, TriangleAlert } from "lucide-react";

import productImg from "@/assets/platform overview.png";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

const signals = [
  { icon: Radio, title: "Connected assets", detail: "Devices · sensors · gateways" },
  { icon: Signal, title: "Sensor history", detail: "Readings · units · timestamps" },
  { icon: TriangleAlert, title: "Anomaly response", detail: "Severity · ownership · progress" },
];

export function ProductHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-18 text-ink-foreground">
      <div aria-hidden className="tech-grid-dark absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto grid min-h-[88svh] max-w-[1440px] items-center gap-12 px-5 py-20 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="tech-label flex items-center gap-4 text-ink-foreground/60"
          >
            <span className="text-signal">/ Zensvora Sentinel</span>
            <span className="h-px w-16 bg-signal" />
            <span>Connected operations</span>
          </motion.div>
          <h1 className="display-xl mt-8">
            {["Know what’s", "connected.", "Know what", "needs you."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className={i === 3 ? "block text-ink-foreground/45" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease }}
                >
                  {line}
                  {i === 3 && <span className="text-signal">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-ink-foreground/65 md:text-lg"
          >
            Sentinel gives operations teams one calm, structured place to manage connected devices,
            understand sensor histories and move unusual events through investigation to resolution.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button asChild variant="signal" size="lg">
              <a href="https://portal.zensvora.net" target="_blank" rel="noreferrer">
                Open Sentinel <ArrowUpRight />
              </a>
            </Button>
            <a
              href="#sentinel-capabilities"
              className="group flex items-center gap-3 px-2 py-2 text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-foreground/35 transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-signal-foreground">
                <ArrowDown className="h-4 w-4" />
              </span>
              Explore the platform
            </a>
          </motion.div>
          <p className="tech-label mt-8 flex items-center gap-2 text-ink-foreground/40">
            <ShieldCheck className="h-3.5 w-3.5 text-signal" />
            Operational records built for human review and follow-through
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 18 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/3] overflow-hidden clip-notch border border-ink-foreground/10 bg-ink-soft">
            <img
              src={productImg}
              alt="Zensvora Sentinel connected operations workspace"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
            <div aria-hidden className="absolute inset-0 overflow-hidden">
              <div className="h-1/3 w-full animate-scan bg-gradient-to-b from-transparent via-signal/20 to-transparent" />
            </div>
            <div className="absolute inset-x-5 bottom-5 grid gap-2 sm:grid-cols-3">
              {signals.map(({ icon: Icon, title, detail }, i) => (
                <div
                  key={title}
                  className="border border-ink-foreground/20 bg-ink/80 p-3 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-signal" />
                    <span className="font-mono text-[0.6rem] text-ink-foreground/40">0{i + 1}</span>
                  </div>
                  <p className="mt-3 text-xs font-medium">{title}</p>
                  <p className="mt-1 text-[0.6rem] leading-relaxed text-ink-foreground/50">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-signal" />
          <p className="tech-label mt-4 flex justify-between text-ink-foreground/40">
            <span>One operational picture</span>
            <span className="text-signal">Assets → response</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
