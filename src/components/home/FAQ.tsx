import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { Reveal, SplitHeading } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { faqs } from "@/data/site";

export function FAQ() {
  return (
    <section id="faq" className="relative border-t border-line py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="08" label="A closer look at how Zensvora works" />
            <SplitHeading
              className="display-lg mt-8"
              lines={[
                "Everything you need",
                <span className="text-steel">to know about Zensvora.</span>,
              ]}
            />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Explore how Zensvora helps organizations manage connected devices, organize
                operational information, and maintain better oversight of infrastructure activities.
                Have another question? Our team is here to help.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="lg:col-span-8">
          <AccordionPrimitive.Root
            type="single"
            collapsible
            defaultValue="item-0"
            className="border-t border-ink"
          >
            {faqs.map((f, i) => (
              <AccordionPrimitive.Item
                key={f.q}
                value={`item-${i}`}
                className="group border-b border-line"
              >
                <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className="flex w-full cursor-pointer items-center gap-6 py-6 text-left">
                    <span className="font-mono text-xs text-muted-foreground group-data-[state=open]:text-signal">
                      {String(i + 1).padStart(2, "0")} /
                    </span>
                    <span className="flex-1 font-display text-lg font-semibold tracking-tight md:text-xl">
                      {f.q}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/40 transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-signal group-data-[state=open]:bg-signal group-data-[state=open]:text-signal-foreground">
                      <Plus className="h-4 w-4" />
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="max-w-2xl pb-7 pl-12 pr-14 text-sm leading-relaxed text-ink/70">
                    {f.a}
                  </p>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
        </Reveal>
      </div>
    </section>
  );
}
