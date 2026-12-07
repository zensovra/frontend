import { motion } from "framer-motion";
import { Info } from "lucide-react";

import intelImg from "@/assets/operational intel.png";
import deviceImg from "@/assets/connected device mang.png";
import platformImg from "@/assets/platform overview.png";
import aboutImg from "@/assets/about.png";
import industry13Img from "@/assets/industries (13).png";
import industry2Img from "@/assets/industries (2).png";
import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { technologies } from "@/data/site";

const images = [intelImg, deviceImg, platformImg, aboutImg, industry13Img, industry2Img];

export function NvidiaShowcase() {
  return (
    <section id="showcase" className="relative border-t border-line bg-secondary py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="02" label="NVIDIA technology showcase" />
            <SplitHeading className="display-lg mt-8" lines={["The edge", <span className="text-steel">intelligence ecosystem.</span>]} />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="flex gap-3 border-l-2 border-signal pl-4 text-sm leading-relaxed text-ink/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              Showcase references only. Zensvora does not currently implement SDK integrations, GPU
              processing, deployed AI models, video analytics pipelines or edge-device connections.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-ink">
          {technologies.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group grid items-center gap-6 border-b border-line py-10 md:grid-cols-12"
            >
              <span className="font-display text-5xl font-semibold text-ink/15 transition-colors duration-500 group-hover:text-signal md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:col-span-4">
                <p className="tech-label text-signal">{t.category}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{t.name}</h3>
              </div>
              <div className="md:col-span-4">
                <p className="text-sm leading-relaxed text-ink/75">{t.text}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="tech-label mr-2 text-ink">Context</span>
                  {t.context}
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-ink md:col-span-3">
                <img
                  src={images[i]}
                  alt={`${t.category} visual`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-[1.2s] group-hover:scale-110 group-hover:grayscale-0"
                />
                <span className="tech-label absolute left-3 top-3 bg-paper px-2 py-1 text-ink">Showcase</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
