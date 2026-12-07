import { SplitHeading, Stagger, StaggerItem } from "@/components/site/motion";
import { SectionLabel } from "@/components/site/SectionLabel";
import { governance } from "@/data/site";

export function EnterpriseGovernance() {
  return (
    <section className="relative bg-ink py-24 text-ink-foreground md:py-36">
      <div aria-hidden className="tech-grid-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="04" label="Governance & enterprise readiness" tone="light" />
        <SplitHeading className="display-lg mt-8 max-w-4xl" lines={["Built for control,", <span className="text-ink-foreground/45">ready for scale.</span>]} />
        <Stagger className="mt-16 grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {governance.map((g, i) => (
            <StaggerItem key={g.title} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-ink-soft">
              <div className="flex items-center justify-between">
                <g.icon className="h-5 w-5 text-signal" />
                <span className="font-mono text-xs text-ink-foreground/40">0{i + 1}</span>
              </div>
              <h3 className="mt-10 font-display text-xl font-semibold tracking-tight">{g.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-foreground/55">{g.text}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-signal transition-transform duration-700 group-hover:scale-x-100" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
