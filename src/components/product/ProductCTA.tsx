import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SplitHeading } from "@/components/site/motion";

export function ProductCTA() {
  return (
    <section className="relative overflow-hidden bg-signal py-24 text-signal-foreground md:py-32">
      <div aria-hidden className="tech-grid-dark absolute inset-0 opacity-40" />
      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between gap-12 px-5 md:px-10 lg:flex-row lg:items-end">
        <div>
          <SplitHeading
            className="display-xl max-w-4xl"
            lines={["Ready to connect", "your operations?"]}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl leading-relaxed text-signal-foreground/80">
              Start with a connected operational picture today, then grow your intelligence
              capabilities as your workflows and data mature.
            </p>
          </Reveal>
        </div>
        <Reveal className="flex flex-wrap gap-4">
          <Button asChild variant="ink" size="lg">
            <a href="https://portal.zensvora.net" target="_blank" rel="noreferrer">
              Open Sentinel <ArrowUpRight />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
