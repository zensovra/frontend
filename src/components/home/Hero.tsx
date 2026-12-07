import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, Radio, Router, Thermometer } from "lucide-react";
import { useRef } from "react";

import zensImage from "@/assets/Zens.png";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

const tags = [
  { label: "DEV-0142", sub: "Edge gateway", x: 14, y: 22 },
  { label: "SNS-TMP-07", sub: "Temperature · °C", x: 78, y: 30 },
  { label: "REC-88213", sub: "Reading archived", x: 82, y: 74 },
  { label: "ANM-031", sub: "Severity 2 · open", x: 18, y: 80 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate min-h-[100svh] overflow-hidden bg-hero pt-18"
    >
      <div aria-hidden className="tech-grid absolute inset-0 -z-10 opacity-40" />

      {/* Device visual */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-x-0 top-24 -z-10 mx-auto aspect-square w-[min(115vw,720px)] md:left-auto md:right-[-4%] md:top-10 md:w-[min(62vw,980px)]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease }}
          className="relative h-full w-full"
        >
          <div className="h-full w-full animate-float">
            <img
              src={zensImage}
              alt=""
              aria-hidden
              className="mask-fade h-full w-full object-cover mix-blend-multiply"
            />
          </div>

          {/* signal rings around the device */}
          <div className="pointer-events-none absolute left-[47%] top-[46%] h-0 w-0">
            {[0, 0.8, 1.6].map((d) => (
              <span
                key={d}
                className="absolute -left-20 -top-20 h-40 w-40 animate-signal-ping rounded-full border border-signal/70"
                style={{ animationDelay: `${d}s` }}
              />
            ))}
          </div>

          {/* connector lines + data tags (hidden on small screens) */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {tags.map((t, i) => (
              <motion.line
                key={t.label}
                x1={47}
                y1={46}
                x2={t.x}
                y2={t.y}
                stroke="currentColor"
                className="animate-dash text-ink/40"
                strokeWidth={1}
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 1.2 + i * 0.15, duration: 1, ease }}
              />
            ))}
          </svg>
          {tags.map((t, i) => (
            <motion.div
              key={t.label}
              className="absolute hidden -translate-x-1/2 -translate-y-1/2 md:block"
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + i * 0.15, duration: 0.6, ease }}
            >
              <div className="flex items-center gap-2 border border-line bg-paper/80 px-2.5 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-signal-ping rounded-full bg-signal" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                <span className="font-mono text-[0.625rem] leading-tight tracking-wider">
                  <span className="block text-ink">{t.label}</span>
                  <span className="block text-muted-foreground">{t.sub}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-[1440px] flex-col px-5 pb-10 md:px-10"
      >
        <div className="mt-[52vw] flex flex-1 flex-col justify-center md:mt-0 md:max-w-[58%]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="tech-label flex items-center gap-4 text-muted-foreground"
          >
            <span className="leading-relaxed">
              Zensvora |
              <br />
              Connected device intelligence
            </span>
            <motion.span
              className="h-px w-24 origin-left bg-ink/40 md:w-40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease }}
            />
            <span className="text-ink">/ 00</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="tech-label mt-6 text-muted-foreground"
          >
            Connected infrastructure / Device management
          </motion.p>

          <h1 className="display-lg mt-5">
            {["Take control", "of your", "connected", "infrastructure"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className={i >= 2 ? "block text-steel" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.4 + i * 0.1, ease }}
                >
                  {line}
                  {i === 3 && <span className="text-signal">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
            className="mt-6 max-w-xl space-y-3 text-[0.95rem] leading-relaxed text-ink/70"
          >
            <p>
              Managing multiple devices, tracking sensor records, and investigating unusual activity
              shouldn&apos;t mean working across disconnected systems.
            </p>
            <p>
              Zensvora brings your connected devices, operational records, sensor information, and
              anomaly investigations together in one organized workspace, helping your team maintain
              visibility and manage infrastructure with greater confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <Button asChild variant="ink" size="lg">
              <Link to="/" hash="overview">
                Explore Our Platform <ArrowUpRight />
              </Link>
            </Button>
            <Link to="/" hash="features" className="group flex items-center gap-3 text-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/40 transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-foreground">
                <ArrowRight className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                Discover Our
                <br />
                Features
              </span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-8 flex items-center gap-4"
        >
          <div className="flex -space-x-2">
            {[Cpu, Router, Radio, Thermometer].map((Icon, i) => (
              <span
                key={i}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-paper bg-ink text-ink-foreground"
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
          <p className="tech-label leading-relaxed text-muted-foreground">
            Device visibility.
            <br />
            <span className="text-signal">Structured data.</span> Better operations.
          </p>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <div className="absolute right-6 top-1/3 hidden flex-col items-center gap-4 xl:flex">
        <p className="tech-label text-center leading-relaxed text-muted-foreground">
          Scroll
          <br />
          for a
          <br />
          closer
          <br />
          look
        </p>
        <div className="relative h-28 w-px bg-ink/20">
          <motion.span
            className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-signal"
            animate={{ top: ["0%", "100%"] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "reverse",
            }}
          />
        </div>
      </div>
    </section>
  );
}
