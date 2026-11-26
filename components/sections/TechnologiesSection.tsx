import { Code2, Database, Layers, Server, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechPill } from "@/components/ui/TechPill";
import {
  TECHNOLOGY_CATEGORIES,
  type TechCategoryId,
} from "@/data/technologies";

const CATEGORY_ICONS: Record<TechCategoryId, typeof Code2> = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export function TechnologiesSection() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="technologies-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="technologies-heading"
          eyebrow="Tecnologías"
          title="Stack utilizado en proyectos reales"
          description="Herramientas, lenguajes y tecnologías aplicadas en el diseño y construcción de las aplicaciones presentadas en este portfolio."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TECHNOLOGY_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            const spanClass =
              index === TECHNOLOGY_CATEGORIES.length - 1
                ? "md:col-span-2 lg:col-span-2"
                : "";

            return (
              <article
                key={category.id}
                className={`flex min-w-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-surface p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-surface-hover ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-canvas text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-ink-primary">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                  {category.items.map((item) => (
                    <TechPill
                      key={item.name}
                      label={item.name}
                      context={item.context}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
