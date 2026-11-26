import { Layers } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURED_PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="proyectos"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="projects-heading"
          eyebrow="Proyectos destacados"
          title="Sistemas diseñados y construidos"
          description="Aplicaciones full-stack orientadas a dominios reales, enfocadas en arquitectura clara, modelado de datos e integración responsable de inteligencia artificial."
          aside={
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
              <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{FEATURED_PROJECTS.length} proyectos principales</span>
            </span>
          }
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
