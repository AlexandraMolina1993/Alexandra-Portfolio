import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderGit2, Globe } from "lucide-react";
import type { ProjectData } from "@/data/projects";
import {
  ProjectGalleryProvider,
  ProjectGalleryTriggerButton,
} from "@/components/ui/ProjectGalleryController";
import { ProjectVisualPreview } from "@/components/ui/ProjectVisualPreview";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechPill } from "@/components/ui/TechPill";

interface ProjectCardProps {
  project: ProjectData;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isPipeline = project.visualVariant === "layered-pipeline";

  return (
    <ProjectGalleryProvider
      projectName={project.shortName}
      screenshots={project.screenshots}
    >
      <article
        className={`group flex min-w-0 flex-col justify-between rounded-xl border transition-colors duration-200 ${
          isPipeline
            ? "border-accent/20 bg-surface hover:border-accent/35"
            : "border-white/[0.09] bg-surface-elevated/80 hover:border-white/[0.18]"
        }`}
      >
        <div className="space-y-6 p-6 sm:p-8">
          {/* Encabezado del proyecto */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-ink-muted">
                {project.indexLabel}
              </span>
              <span aria-hidden="true" className="h-3.5 w-px bg-white/12" />
              <span className="font-mono text-xs tracking-wide text-ink-secondary">
                {project.shortName}
              </span>
            </div>
            <StatusBadge tone={isPipeline ? "accent" : "neutral"}>
              {project.category}
            </StatusBadge>
          </div>

          {/* Título completo y descripción */}
          <div className="space-y-3">
            <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-[1.35rem] sm:leading-snug">
              {project.fullName}
            </h3>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
              {project.description}
            </p>
          </div>

          {/* Captura principal representativa y acceso a galería */}
          <ProjectVisualPreview
            projectName={project.shortName}
            screenshots={project.screenshots}
          />

          {/* Arquitectura y capacidades clave */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h4 className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                Arquitectura y alcance funcional
              </h4>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {project.architectureSummary}
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {project.architectureHighlights.map((item) => (
                <li
                  key={item.label}
                  className="rounded-lg border border-white/[0.06] bg-canvas/60 p-3.5"
                >
                  <p className="text-xs font-semibold text-ink-primary">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack tecnológico */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              Stack tecnológico
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <TechPill key={tech} label={tech} variant="subtle" />
              ))}
            </div>
          </div>
        </div>

        {/* Enlaces al caso de estudio, demo pública, repositorio y galería */}
        <div className="space-y-3.5 border-t border-white/[0.07] px-6 py-5 sm:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href={`/proyectos/${project.slug}`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink-primary px-4 py-2.5 text-xs font-semibold text-canvas transition-colors duration-200 hover:bg-white focus-visible:bg-white"
            >
              <span>Ver caso de estudio</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-accent/35 bg-accent/10 px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors duration-200 hover:border-accent/60 hover:bg-accent/20 hover:text-white focus-visible:border-accent focus-visible:bg-accent/20 focus-visible:text-white"
              >
                <Globe className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span>Ver demo</span>
                <span className="sr-only">
                  {" "}
                  de {project.shortName} (se abre en una pestaña nueva)
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <span className="inline-flex min-h-11 w-full items-center justify-center font-mono text-xs text-ink-muted">
                {project.demoPlaceholder}
              </span>
            )}

            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/14 bg-canvas/80 px-4 py-2.5 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-white/30 hover:bg-surface-hover hover:text-white focus-visible:border-accent focus-visible:bg-surface-hover focus-visible:text-white"
              >
                <FolderGit2
                  className="h-3.5 w-3.5 shrink-0 text-ink-secondary"
                  aria-hidden="true"
                />
                <span>Ver código</span>
                <span className="sr-only">
                  {" "}
                  de {project.shortName} en GitHub (se abre en una pestaña nueva)
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-ink-secondary"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 text-xs text-ink-muted">
                <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{project.repositoryPlaceholder}</span>
              </span>
            )}

            <ProjectGalleryTriggerButton
              screenshotCount={project.screenshots.length}
            />
          </div>

          {project.demoUrl && project.demoAccessNote ? (
            <p className="text-xs leading-relaxed text-ink-muted lg:min-h-[3.75rem]">
              {project.demoAccessNote}
            </p>
          ) : null}
        </div>
      </article>
    </ProjectGalleryProvider>
  );
}
