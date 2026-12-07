import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import productImg from "@/assets/platform overview.png";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProductHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink pt-18 text-ink-foreground">
      <div aria-hidden className="tech-grid-dark absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto grid min-h-[92svh] max-w-[1440px] items-center gap-10 px-5 py-16 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="tech-label flex items-center gap-4 text-ink-foreground/60"
          >
            <span className="text-signal">/ Product</span>
            <span className="h-px w-16 bg-signal" />
            <span>Technical foundation</span>
          </motion.div>
          <h1 className="display-xl mt-8">
            {["The technology", "behind connected", "intelligence"].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className={i === 2 ? "block text-ink-foreground/45" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.1, ease }}
                >
                  {l}
                  {i === 2 && <span className="text-signal">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease }}
            className="mt-8 max-w-md leading-relaxed text-ink-foreground/65"
          >
            Explore the broader technology ecosystem shaping the future of intelligent connected
            infrastructure, edge computing and advanced data analytics.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button asChild variant="signal" size="lg">
              <a href="#showcase">
                View the showcase <ArrowDown />
              </a>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link to="/" hash="contact">
                Get in touch <ArrowUpRight />
              </Link>
            </Button>
          </motion.div>
        </div>

        <motion.div style={{ y }} className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, ease }}
            className="relative aspect-[4/3] overflow-hidden clip-notch"
          >
            <img
              src={productImg}
              alt="Zensvora platform overview"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="h-1/3 w-full animate-scan bg-gradient-to-b from-transparent via-signal/20 to-transparent" />
            </div>
          </motion.div>
          <div className="tech-label absolute -bottom-8 left-0 flex gap-8 text-ink-foreground/50">
            <span>Edge compute</span>
            <span>Inference</span>
            <span className="text-signal">Analytics</span>
          </div>
          <span className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-signal" />
        </motion.div>
      </div>
    </section>
  );
}
