import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Recorded sensor trace drawing itself. */
export function SignalVisual() {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const x = (i / 40) * 300;
    const y = 60 + Math.sin(i * 0.55) * 18 + Math.sin(i * 1.7) * 6;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" aria-hidden>
      {[20, 40, 60, 80, 100].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} className="stroke-ink-foreground/10" strokeWidth="1" />
      ))}
      <motion.polyline
        points={pts}
        fill="none"
        className="stroke-signal"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease }}
      />
      <motion.circle
        r="4"
        cx="0"
        cy="0"
        className="fill-signal"
        style={{ offsetPath: `path("M ${pts.replace(/ /g, " L ")}")` }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}

/** Trace with a highlighted unusual spike. */
export function AnomalyVisual() {
  const d =
    "M0 80 L30 76 L60 82 L90 74 L120 79 L140 77 L155 22 L170 84 L190 76 L220 80 L250 73 L280 78 L300 76";
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" aria-hidden>
      <motion.path
        d={d}
        fill="none"
        className="stroke-ink"
        strokeWidth="1.75"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease }}
      />
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.4, duration: 0.5 }}
        style={{ transformOrigin: "155px 22px" }}
      >
        <circle cx="155" cy="22" r="14" className="fill-signal/15 stroke-signal" strokeWidth="1" />
        <circle cx="155" cy="22" r="3.5" className="fill-signal" />
        <rect x="174" y="8" width="58" height="18" className="fill-signal" />
        <text x="203" y="21" textAnchor="middle" className="fill-signal-foreground font-mono" fontSize="9">
          SEV-2
        </text>
      </motion.g>
    </svg>
  );
}

/** Investigation stages with a moving progress marker. */
export function WorkflowVisual() {
  const stages = ["Open", "Assigned", "Investigating", "Resolved"];
  return (
    <div className="relative flex h-full flex-col justify-center gap-3" aria-hidden>
      <div className="relative mx-2 h-px bg-ink/20">
        <motion.div
          className="absolute left-0 top-0 h-px bg-signal"
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease }}
        />
        {stages.map((_, i) => (
          <motion.span
            key={i}
            className="absolute -top-[5px] h-[11px] w-[11px] -translate-x-1/2 rounded-full border-2 border-signal bg-paper"
            style={{ left: `${(i / (stages.length - 1)) * 100}%` }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.55 }}
          />
        ))}
      </div>
      <div className="flex justify-between font-mono text-[0.6rem] uppercase tracking-wider text-muted-foreground">
        {stages.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}

/** Report bars growing in. */
export function BarsVisual() {
  const bars = [38, 62, 45, 80, 54, 92, 66, 48, 74, 58, 86, 70];
  return (
    <div className="flex h-full items-end gap-1.5 md:gap-2" aria-hidden>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={i === 5 ? "flex-1 bg-signal" : "flex-1 bg-ink-foreground/20"}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.9, ease }}
        />
      ))}
    </div>
  );
}
