type Props = { className?: string; tone?: "night" | "ivory" };

/** Monogramme « JFD » : deux capitales serif et un filet or. */
export function Monogram({ className = "h-10 w-10", tone = "night" }: Props) {
  const fg = tone === "night" ? "var(--color-night)" : "var(--color-ivory)";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="0.5" y="0.5" width="47" height="47" fill="none" stroke="var(--color-gold)" strokeWidth="1" />
      <text x="24" y="30.5" textAnchor="middle" fill={fg} style={{ fontFamily: "var(--font-serif)", fontSize: 17, fontWeight: 500, letterSpacing: "-0.02em" }}>
        JFD
      </text>
      <line x1="17" y1="37" x2="31" y2="37" stroke="var(--color-gold)" strokeWidth="0.8" />
    </svg>
  );
}

export function Wordmark({ tone = "night" }: { tone?: "night" | "ivory" }) {
  return (
    <span className="flex items-center gap-3">
      <Monogram className="h-9 w-9 shrink-0" tone={tone} />
      <span className={`font-serif text-[1.08rem] leading-none tracking-[-0.01em] sm:text-[1.35rem] ${tone === "night" ? "text-night" : "text-ivory"}`}>
        <span className="hidden sm:inline">Joseph Fifamè </span>
        <span className="max-[374px]:hidden sm:hidden">Joseph </span>
        <span className="tracking-[0.04em]">DJOGBENOU</span>
      </span>
    </span>
  );
}
