import { BrainCircuit, Compass, Layers, Server } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_CONTENT } from "@/data/profile";

const PILLAR_ICONS = {
  analysis: Compass,
  fullstack: Server,
  architecture: Layers,
  "applied-ai": BrainCircuit,
} as const;

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="about-heading"
          eyebrow={ABOUT_CONTENT.eyebrow}
          title={ABOUT_CONTENT.title}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-5">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            <div className="rounded-xl border border-white/[0.08] bg-surface p-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Principio de diseño
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-primary/90">
                Priorizar código legible, separación de responsabilidades y
                decisiones técnicas trazables por sobre soluciones complejas sin
                justificación.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const Icon =
                PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Layers;
              return (
                <article
                  key={pillar.id}
                  className="rounded-xl border border-white/[0.08] bg-surface p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-surface-hover"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-canvas text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-ink-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
