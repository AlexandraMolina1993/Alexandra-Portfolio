import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  compact?: boolean;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  aside,
  compact = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between ${
        compact ? "mb-7 sm:mb-8" : "mb-12 gap-5 sm:mb-14"
      }`}
    >
      <div className={compact ? "max-w-3xl space-y-2.5" : "max-w-2xl space-y-3"}>
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-accent uppercase">
          <span aria-hidden="true" className="h-px w-5 bg-accent/60" />
          {eyebrow}
        </p>
        <h2
          id={id}
          className={
            compact
              ? "text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl lg:leading-snug"
              : "text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl lg:text-[2rem] lg:leading-tight"
          }
        >
          {title}
        </h2>
        {description ? (
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
