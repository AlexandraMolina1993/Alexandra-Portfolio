import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit2, Globe, Images } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechPill } from "@/components/ui/TechPill";
import type { CaseStudyData } from "@/data/case-studies";
import { SITE_IDENTITY } from "@/data/profile";

interface CaseStudyHeaderProps {
  caseStudy: CaseStudyData;
}

export function CaseStudyHeader({ caseStudy }: CaseStudyHeaderProps) {
  const stackTechNames = caseStudy.stack.items.map((item) => item.name);

  return (
    <header className="bg-grid-subtle border-b border-white/[0.08] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="animate-fade-up space-y-8">
          {/* Ruta de regreso y metadato de índice */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#proyectos"
              className="group inline-flex min-h-11 items-center gap-2 rounded-md border border-white/[0.09] bg-surface/90 px-3.5 py-2.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-accent/40 hover:bg-surface-hover hover:text-ink-primary"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Volver a proyectos</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone="accent" showDot>
                {caseStudy.demoStatus}
              </StatusBadge>
              <StatusBadge tone="neutral">{caseStudy.category}</StatusBadge>
            </div>
          </div>

          {/* Título editorial y contexto */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-accent uppercase">
                <span>Caso de estudio {caseStudy.indexLabel}</span>
                <span aria-hidden="true" className="h-3 w-px bg-white/15" />
                <span className="text-ink-muted">{caseStudy.shortName}</span>
              </p>

              <h1 className="text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                {caseStudy.fullName}
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {caseStudy.briefDescription}
              </p>

              {/* Acciones principales desde el encabezado */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={caseStudy.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-primary px-5 py-2.5 text-sm font-semibold text-canvas transition-colors duration-200 hover:bg-white focus-visible:bg-white"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir demo operativa</span>
                  <span className="sr-only">
                    {" "}
                    de {caseStudy.shortName} (se abre en una pestaña nueva)
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={caseStudy.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/14 bg-surface px-5 py-2.5 text-sm font-medium text-ink-primary transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover hover:text-white"
                >
                  <FolderGit2
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>Ver repositorio</span>
                  <span className="sr-only">
                    {" "}
                    de {caseStudy.shortName} en GitHub (se abre en una pestaña
                    nueva)
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-secondary"
                    aria-hidden="true"
                  />
                </a>

                {caseStudy.screenshots.length > 0 ? (
                  <a
                    href="#galeria"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.09] bg-canvas/80 px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-200 hover:border-white/25 hover:bg-surface-hover hover:text-ink-primary"
                  >
                    <Images
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>Ver galería ({caseStudy.screenshots.length})</span>
                  </a>
                ) : null}
              </div>

              {caseStudy.demoAccessNote ? (
                <p className="max-w-2xl text-xs leading-relaxed text-ink-muted">
                  {caseStudy.demoAccessNote}
                </p>
              ) : null}
            </div>

            {/* Tarjeta lateral de contexto verificado */}
            <aside
              aria-label="Contexto técnico del proyecto"
              className="rounded-xl border border-white/[0.09] bg-surface/95 p-5 sm:p-6 lg:col-span-4"
            >
              <dl className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <dt className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                    Contexto de desarrollo
                  </dt>
                  <dd className="leading-relaxed text-ink-secondary">
                    {caseStudy.developmentContext}
                  </dd>
                </div>

                <div className="border-t border-white/[0.07] pt-3.5">
                  <dt className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                    Autoría técnica
                  </dt>
                  <dd className="mt-1 font-medium text-ink-primary">
                    {SITE_IDENTITY.fullName}
                  </dd>
                  <dd className="text-xs text-ink-muted">
                    {SITE_IDENTITY.presentation} ·{" "}
                    {SITE_IDENTITY.professionalTitle}
                  </dd>
                </div>

                <div className="border-t border-white/[0.07] pt-3.5">
                  <dt className="mb-2 font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                    Stack tecnológico
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {stackTechNames.map((tech) => (
                      <TechPill key={tech} label={tech} variant="subtle" />
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </Container>
    </header>
  );
}
