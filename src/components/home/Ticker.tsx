const items = [
  "Device registry",
  "Sensor records",
  "Gateways",
  "Anomaly reports",
  "Severity classification",
  "Investigation notes",
  "Operational events",
  "Historical trends",
  "Infrastructure reports",
];

export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line-dark bg-ink py-4 text-ink-foreground">
      <div className="flex w-max animate-marquee gap-10">
        {row.map((t, i) => (
          <span key={i} className="tech-label flex items-center gap-10 text-ink-foreground/70">
            {t}
            <span className="h-1.5 w-1.5 rotate-45 bg-signal" />
          </span>
        ))}
      </div>
    </div>
  );
}
