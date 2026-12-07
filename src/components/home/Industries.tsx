import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { industries } from "@/data/site";

export function Industries() {
  return (
    <section className="relative py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="04" label="Industries" />
            <SplitHeading
              className="display-lg mt-8"
              lines={["Intelligence", "for a connected", <span className="text-steel">tomorrow.</span>]}
            />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-sm leading-relaxed text-ink/70">
                From factory floors to city infrastructure, Zensvora gives every connected
                environment a structured operational memory.
              </p>
              <Button asChild variant="outline" className="mt-10">
                <Link to="/" hash="contact">
                  Discuss your industry <ArrowUpRight />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3" stagger={0.08}>
          {industries.map((ind, i) => (
            <StaggerItem key={ind.title}>
              <article className="group relative flex h-[420px] flex-col overflow-hidden border border-line bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <Plus className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90 group-hover:text-signal" />
                  </div>
                  <h3 className="mt-5 max-w-[14ch] font-display text-xl font-semibold leading-tight tracking-tight">
                    {ind.title}
                  </h3>
                  <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">
                    {ind.text}
                  </p>
                </div>
                <div className="relative mt-auto h-48 overflow-hidden [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%,0_32%)]">
                  <img
                    src={ind.image}
                    alt={`${ind.title} environment`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-[1.2s] ease-out group-hover:scale-110 group-hover:grayscale-0"
                  />
                </div>
                <span className="absolute bottom-5 left-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-ink/50 bg-paper transition-all duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-foreground">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
