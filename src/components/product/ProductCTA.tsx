import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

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
              Bring your connected devices, sensor records, and infrastructure operations together
              with a clearer, more organized approach.
            </p>
          </Reveal>
        </div>
        <Reveal className="flex flex-wrap gap-4">
          <Button asChild variant="ink" size="lg">
            <Link to="/" hash="contact">
              Get in touch <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg" className="border-signal-foreground/60">
            <Link to="/" hash="home">
              <ArrowLeft /> Back to home
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
