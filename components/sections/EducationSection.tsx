import { BookOpen, GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EDUCATION_CONTENT } from "@/data/profile";

export function EducationSection() {
  return (
    <section
      id="formacion"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="education-heading"
          eyebrow={EDUCATION_CONTENT.eyebrow}
          title={EDUCATION_CONTENT.sectionTitle}
        />

        <div className="rounded-xl border border-white/[0.09] bg-surface p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                  {EDUCATION_CONTENT.title}
                </h3>
                <p className="font-mono text-xs tracking-wide text-accent sm:text-sm">
                  {EDUCATION_CONTENT.institution}
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {EDUCATION_CONTENT.summary}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <StatusBadge showDot tone="accent">
                {EDUCATION_CONTENT.statusNote}
              </StatusBadge>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              <BookOpen className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Ejes técnicos de la formación</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {EDUCATION_CONTENT.highlights.map((item) => (
                <div
                  key={item.area}
                  className="rounded-lg border border-white/[0.07] bg-canvas/70 p-5"
                >
                  <h4 className="text-sm font-semibold text-ink-primary">
                    {item.area}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
