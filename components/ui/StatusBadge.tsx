import type { ReactNode } from "react";

interface StatusBadgeProps {
  children: ReactNode;
  showDot?: boolean;
  tone?: "neutral" | "accent";
}

export function StatusBadge({
  children,
  showDot = false,
  tone = "neutral",
}: StatusBadgeProps) {
  const toneClasses =
    tone === "accent"
      ? "border-accent/30 bg-accent/10 text-accent"
      : "border-white/10 bg-white/[0.03] text-ink-secondary";

  const dotClasses = tone === "accent" ? "bg-accent" : "bg-ink-secondary";

  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs leading-snug tracking-wide ${toneClasses}`}
    >
      {showDot ? (
        <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClasses}`} />
      ) : null}
      {children}
    </span>
  );
}
