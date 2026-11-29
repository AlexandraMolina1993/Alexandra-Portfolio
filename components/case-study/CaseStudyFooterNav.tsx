import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2, Globe } from "lucide-react";
import { Container } from "@/components/layout/Container";
import type { CaseStudyData } from "@/data/case-studies";

interface CaseStudyFooterNavProps {
  currentCaseStudy: CaseStudyData;
  otherCaseStudy: CaseStudyData;
}

export function CaseStudyFooterNav({
  currentCaseStudy,
  otherCaseStudy,
}: CaseStudyFooterNavProps) {
  return (
    <section
      aria-labelledby="heading-cierre-navegacion"
      className="border-t border-white/[0.08] bg-surface/50 py-14 sm:py-16"
    >
      <Container>
        <div className="space-y-8">
          {/* Bloque de enlaces directos del proyecto actual */}
          <div className="flex flex-col gap-5 rounded-xl border border-white/[0.09] bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                Explorar el proyecto en vivo
              </p>
              <h2
                id="heading-cierre-navegacion"
                className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl"
              >
                Demo y código fuente de {currentCaseStudy.shortName}
              </h2>
              <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Accedé a la demostración operativa o inspeccioná la estructura
                del repositorio en GitHub.
              </p>
              {currentCaseStudy.demoAccessNote ? (
                <p className="text-xs leading-relaxed text-ink-muted">
                  {currentCaseStudy.demoAccessNote}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={currentCaseStudy.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-primary px-4 py-2.5 text-xs font-semibold text-canvas transition-colors duration-200 hover:bg-white focus-visible:bg-white sm:text-sm"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>Ver demo</span>
                <span className="sr-only">
                  {" "}
                  de {currentCaseStudy.shortName} (se abre en una pestaña nueva)
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={currentCaseStudy.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/14 bg-canvas px-4 py-2.5 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover sm:text-sm"
              >
                <FolderGit2
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                <span>Ver repositorio</span>
                <span className="sr-only">
                  {" "}
                  de {currentCaseStudy.shortName} en GitHub (se abre en una
                  pestaña nueva)
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-secondary"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Navegación al listado y al otro caso de estudio */}
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/#proyectos"
              className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-canvas/80 p-5 transition-colors duration-200 hover:border-white/[0.18] hover:bg-surface sm:p-6"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                <ArrowLeft
                  className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Listado principal</span>
              </span>
              <div className="mt-3 space-y-1">
                <p className="text-base font-semibold text-ink-primary">
                  Volver al listado de proyectos
                </p>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Regresá a la vista general del portfolio para recorrer todos
                  los proyectos y áreas técnicas.
                </p>
              </div>
            </Link>

            <Link
              href={`/proyectos/${otherCaseStudy.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-accent/20 bg-surface p-5 transition-colors duration-200 hover:border-accent/45 hover:bg-surface-hover sm:p-6"
            >
              <span className="inline-flex items-center justify-between gap-2 font-mono text-xs tracking-[0.12em] text-accent uppercase">
                <span>Siguiente caso de estudio · {otherCaseStudy.indexLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <div className="mt-3 space-y-1">
                <p className="text-base font-semibold text-ink-primary">
                  {otherCaseStudy.shortName}
                </p>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {otherCaseStudy.fullName}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
