import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  label,
  className,
  tone = "dark",
}: {
  index: string;
  label: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "tech-label flex items-center gap-4",
        tone === "dark" ? "text-muted-foreground" : "text-ink-foreground/60",
        className,
      )}
    >
      <span className="text-signal">/ {index}</span>
      <motion.span
        aria-hidden
        className="h-px w-10 origin-left bg-signal"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <span>{label}</span>
    </div>
  );
}
