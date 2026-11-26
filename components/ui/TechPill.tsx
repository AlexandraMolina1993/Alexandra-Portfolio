interface TechPillProps {
  label: string;
  context?: string;
  variant?: "default" | "subtle";
}

export function TechPill({
  label,
  context,
  variant = "default",
}: TechPillProps) {
  const baseClasses =
    variant === "subtle"
      ? "border-white/[0.08] bg-canvas/80 text-ink-secondary"
      : "border-white/[0.1] bg-white/[0.03] text-ink-primary";

  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 rounded-md border px-2.5 py-1 text-xs font-medium tracking-tight transition-colors duration-200 hover:border-white/[0.18] ${baseClasses}`}
    >
      <span>{label}</span>
      {context ? (
        <span className="font-mono text-xs font-normal text-ink-muted">
          · {context}
        </span>
      ) : null}
    </span>
  );
}
