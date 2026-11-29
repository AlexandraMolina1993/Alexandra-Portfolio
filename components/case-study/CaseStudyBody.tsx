import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { CaseStudyGallery } from "@/components/case-study/CaseStudyGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechPill } from "@/components/ui/TechPill";
import type { CaseStudyData } from "@/data/case-studies";

interface CaseStudyBodyProps {
  caseStudy: CaseStudyData;
}

export function CaseStudyBody({ caseStudy }: CaseStudyBodyProps) {
  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Resumen ejecutivo */}
      <section
        id="resumen-ejecutivo"
        aria-labelledby="heading-resumen-ejecutivo"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-resumen-ejecutivo"
          eyebrow="01 · Resumen ejecutivo"
          title="Visión general del proyecto"
          compact
        />

        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
              Qué es el proyecto
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {caseStudy.executiveSummary.whatItIs}
            </p>
          </article>

          <article className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
              Problema abordado
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {caseStudy.executiveSummary.problemAddressed}
            </p>
          </article>

          <article className="rounded-xl border border-accent/20 bg-surface-elevated/90 p-5 sm:p-6">
            <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
              Solución propuesta
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-primary/90">
              {caseStudy.executiveSummary.proposedSolution}
            </p>
          </article>
        </div>
      </section>

      {/* 2. El problema */}
      <section
        id="problema"
        aria-labelledby="heading-problema"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-problema"
          eyebrow="02 · El problema"
          title="Contexto y necesidad identificada"
          compact
        />

        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink-primary">
                Contexto del dominio
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {caseStudy.problem.context}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink-primary">
                Necesidad identificada
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {caseStudy.problem.identifiedNeed}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              Dificultades principales a resolver
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {caseStudy.problem.difficulties.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-white/[0.07] bg-canvas/80 p-5"
                >
                  <h4 className="text-sm font-semibold text-ink-primary">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Objetivos y alcance */}
      <section
        id="objetivos-alcance"
        aria-labelledby="heading-objetivos-alcance"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-objetivos-alcance"
          eyebrow="03 · Objetivos y alcance"
          title="Metas funcionales y límites explícitos"
          compact
        />

        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink-primary">
                Objetivos principales
              </h3>
              <ul className="mt-4 space-y-3">
                {caseStudy.objectivesScope.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink-primary">
                Alcance funcional verificado
              </h3>
              <ul className="mt-4 space-y-3">
                {caseStudy.objectivesScope.functionalScope.map((scope) => (
                  <li
                    key={scope}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Límites explícitos de la solución */}
          <div className="rounded-xl border border-white/[0.1] bg-surface-elevated/80 p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <AlertCircle
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold text-ink-primary">
                Límites de la solución y criterios de alcance
              </h3>
            </div>
            <ul className="mt-3.5 space-y-2">
              {caseStudy.objectivesScope.boundaries.map((boundary) => (
                <li
                  key={boundary}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                  />
                  <span>{boundary}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/[0.07] pt-3.5 text-xs leading-relaxed text-ink-primary/90 sm:text-sm">
              {caseStudy.objectivesScope.boundaryNote}
            </p>
          </div>
        </div>
      </section>

      {/* 4. La solución */}
      <section
        id="solucion"
        aria-labelledby="heading-solucion"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-solucion"
          eyebrow="04 · La solución"
          title="Enfoque adoptado y funcionamiento general"
          compact
        />

        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-white/[0.08] bg-surface p-5">
              <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                Enfoque adoptado
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {caseStudy.solution.approach}
              </p>
            </article>

            <article className="rounded-xl border border-white/[0.08] bg-surface p-5">
              <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                Funcionamiento general
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {caseStudy.solution.generalOperation}
              </p>
            </article>

            <article className="rounded-xl border border-white/[0.08] bg-surface p-5">
              <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                Valor de la propuesta
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {caseStudy.solution.proposalValue}
              </p>
            </article>
          </div>

          {caseStudy.solution.processingFlow ? (
            <div className="rounded-xl border border-accent/20 bg-surface-elevated/80 p-5 sm:p-6">
              <div className="max-w-3xl space-y-1.5">
                <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                  {caseStudy.solution.processingFlow.eyebrow}
                </p>
                <h3 className="text-base font-semibold tracking-tight text-ink-primary sm:text-lg">
                  {caseStudy.solution.processingFlow.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {caseStudy.solution.processingFlow.description}
                </p>
              </div>

              <ol
                className={`mt-5 grid gap-3.5 sm:grid-cols-2 ${
                  caseStudy.solution.processingFlow.stages.length === 4
                    ? "xl:grid-cols-4"
                    : "lg:grid-cols-3"
                }`}
              >
                {caseStudy.solution.processingFlow.stages.map((stage) => (
                  <li
                    key={stage.step}
                    className="min-w-0 rounded-lg border border-white/[0.08] bg-canvas/80 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        Etapa {stage.step}
                      </span>
                      <span className="rounded border border-white/[0.09] bg-surface px-2 py-0.5 font-mono text-xs text-ink-muted">
                        {stage.role}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-ink-primary">
                      {stage.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {stage.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <Workflow
                className="h-4 w-4 text-accent"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold text-ink-primary">
                Flujo operativo de punta a punta
              </h3>
            </div>

            <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {caseStudy.solution.workflowSteps.map((step) => (
                <li
                  key={step.step}
                  className="rounded-lg border border-white/[0.07] bg-canvas/75 p-4"
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    Paso {step.step}
                  </span>
                  <h4 className="mt-1.5 text-sm font-semibold text-ink-primary">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Funcionalidades principales */}
      <section
        id="funcionalidades"
        aria-labelledby="heading-funcionalidades"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-funcionalidades"
          eyebrow="05 · Funcionalidades principales"
          title={caseStudy.features.groupKindLabel}
          description={caseStudy.features.intro}
          compact
        />

        <div className="space-y-8">
          <div
            className={`grid gap-5 ${
              caseStudy.features.groups.length === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-2"
            }`}
          >
            {caseStudy.features.groups.map((group) => (
              <article
                key={group.title}
                className="flex flex-col rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink-primary">
                    {group.title}
                  </h3>
                  {group.badge ? (
                    <StatusBadge tone="neutral">{group.badge}</StatusBadge>
                  ) : null}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {group.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Bloques técnicos especializados */}
          {caseStudy.features.specialBlocks.map((block) => (
            <div
              key={block.title}
              className="rounded-xl border border-accent/20 bg-surface-elevated/80 p-5 sm:p-6"
            >
              <div className="max-w-3xl space-y-2">
                <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                  {block.eyebrow}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                  {block.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {block.description}
                </p>
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {block.items.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-lg border border-white/[0.07] bg-canvas/80 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-ink-primary">
                        {item.title}
                      </h4>
                      {item.tag ? (
                        <span className="rounded border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent">
                          {item.tag}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>

              {block.footnote ? (
                <p className="mt-5 border-t border-white/[0.07] pt-3.5 text-xs leading-relaxed text-ink-muted">
                  {block.footnote}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* 6. Arquitectura */}
      <section
        id="arquitectura"
        aria-labelledby="heading-arquitectura"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-arquitectura"
          eyebrow="06 · Arquitectura"
          title="Componentes, capas e integraciones"
          description={caseStudy.architecture.summary}
          compact
        />

        <div className="space-y-6">
          {/* Diagrama visual por capas */}
          <figure className="bg-dots-subtle rounded-xl border border-white/[0.09] bg-canvas/90 p-5 sm:p-6">
            <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-accent uppercase">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Mapa arquitectónico verificado
                  <span className="sr-only"> de {caseStudy.shortName}</span>
                </span>
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {caseStudy.architecture.layers.length} capas principales
              </span>
            </figcaption>

            <div className="grid gap-4 md:grid-cols-2">
              {caseStudy.architecture.layers.map((layer) => (
                <article
                  key={layer.id}
                  className={`rounded-lg border p-5 ${
                    layer.tone === "accent"
                      ? "border-accent/25 bg-surface"
                      : "border-white/[0.08] bg-surface-elevated/90"
                  }`}
                >
                  <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                    {layer.tag}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-ink-primary">
                    {layer.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-ink-muted">
                    {layer.subtitle}
                  </p>

                  <ul className="mt-3.5 space-y-2 border-t border-white/[0.07] pt-3.5">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </figure>

          {/* Conexiones entre componentes */}
          <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              Interacciones entre capas e integraciones
            </h3>
            <div className="mt-4 space-y-3">
              {caseStudy.architecture.connections.map((conn) => (
                <div
                  key={`${conn.from}-${conn.to}`}
                  className="rounded-lg border border-white/[0.07] bg-canvas/75 p-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-primary">
                    <span>{conn.from}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{conn.to}</span>
                    <span className="rounded border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent sm:ml-auto">
                      {conn.mechanism}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {conn.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-4">
              <h4 className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                Principios estructurales
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {caseStudy.architecture.principles.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                  >
                    <Cpu
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Stack tecnológico */}
      <section
        id="stack"
        aria-labelledby="heading-stack"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-stack"
          eyebrow="07 · Stack tecnológico"
          title="Tecnologías confirmadas y su función"
          description={caseStudy.stack.intro}
          compact
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {caseStudy.stack.items.map((tech) => (
            <article
              key={tech.name}
              className="rounded-xl border border-white/[0.08] bg-surface p-5 transition-colors duration-200 hover:border-white/[0.16]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="inline-flex leading-none">
                  <TechPill label={tech.name} variant="default" />
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  {tech.category}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-ink-primary">
                {tech.role}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {tech.rationale}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Decisiones técnicas */}
      <section
        id="decisiones-tecnicas"
        aria-labelledby="heading-decisiones-tecnicas"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-decisiones-tecnicas"
          eyebrow="08 · Decisiones técnicas"
          title="Criterios de diseño y sus fundamentos"
          description={caseStudy.technicalDecisions.intro}
          compact
        />

        <div className="space-y-4">
          {caseStudy.technicalDecisions.decisions.map((item, index) => (
            <article
              key={item.title}
              className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6"
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-accent/25 bg-accent/10 font-mono text-xs font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="space-y-2.5">
                  <h3 className="text-base font-semibold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-primary/90">
                    {item.decision}
                  </p>
                  <p className="border-l-2 border-accent/35 pl-3.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    <span className="font-medium text-ink-primary">
                      Motivo técnico:{" "}
                    </span>
                    {item.rationale}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sección especial de Salita Feliz: Auditoría y evolución de seguridad */}
      {caseStudy.securityEvolution ? (
        <section
          id="auditoria-seguridad"
          aria-labelledby="heading-auditoria-seguridad"
          className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
        >
          <SectionHeading
            id="heading-auditoria-seguridad"
            eyebrow={caseStudy.securityEvolution.eyebrow}
            title={caseStudy.securityEvolution.title}
            description={caseStudy.securityEvolution.intro}
            compact
          />

          <div className="rounded-xl border border-accent/25 bg-surface p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {caseStudy.securityEvolution.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-lg border border-white/[0.07] bg-canvas/80 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-ink-primary">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {pillar.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-accent/20 bg-accent/[0.06] p-4 sm:p-5">
              <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                Aprendizaje de ingeniería
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-primary/95">
                {caseStudy.securityEvolution.takeaway}
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              {caseStudy.securityEvolution.scopeNote}
            </p>
          </div>
        </section>
      ) : null}

      {/* 9/10. Desafíos y aprendizajes */}
      <section
        id="desafios-aprendizajes"
        aria-labelledby="heading-desafios-aprendizajes"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-desafios-aprendizajes"
          eyebrow={
            caseStudy.securityEvolution
              ? "10 · Desafíos y aprendizajes"
              : "09 · Desafíos y aprendizajes"
          }
          title="Problemas abordados y experiencia adquirida"
          description={caseStudy.challengesLearnings.intro}
          compact
        />

        <div className="space-y-4">
          {caseStudy.challengesLearnings.items.map((item) => (
            <article
              key={item.challenge}
              className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h3 className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                    Desafío técnico
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-primary">
                    {item.challenge}
                  </p>
                </div>

                <div className="border-t border-white/[0.07] pt-3.5 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                  <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                    Solución implementada
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.solution}
                  </p>
                </div>

                <div className="border-t border-white/[0.07] pt-3.5 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                  <h3 className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                    Aprendizaje
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.learning}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10/11. Resultados verificables */}
      <section
        id="resultados"
        aria-labelledby="heading-resultados"
        className="scroll-mt-24 border-b border-white/[0.08] pb-14 sm:pb-16"
      >
        <SectionHeading
          id="heading-resultados"
          eyebrow={
            caseStudy.securityEvolution
              ? "11 · Resultados verificables"
              : "10 · Resultados verificables"
          }
          title="Estado actual y capacidades comprobadas"
          description={caseStudy.verifiableResults.intro}
          compact
        />

        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-12">
            <div className="rounded-xl border border-white/[0.08] bg-surface p-5 sm:p-6 md:col-span-7">
              <h3 className="text-sm font-semibold text-ink-primary">
                Funcionalidades implementadas
              </h3>
              <ul className="mt-4 space-y-2.5">
                {caseStudy.verifiableResults.implementedCapabilities.map(
                  (capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-surface-elevated/90 p-5 sm:p-6 md:col-span-5">
              <div>
                <h3 className="text-sm font-semibold text-ink-primary">
                  Características comprobadas
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {caseStudy.verifiableResults.verifiedTraits.map((trait) => (
                    <li
                      key={trait}
                      className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 border-t border-white/[0.08] pt-4">
                <StatusBadge tone="accent" showDot>
                  {caseStudy.demoStatus}
                </StatusBadge>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {caseStudy.verifiableResults.demoOperationalStatus}
                </p>
              </div>
            </div>
          </div>

          <p className="rounded-lg border border-white/[0.07] bg-canvas/80 px-4 py-3 text-xs leading-relaxed text-ink-muted">
            {caseStudy.verifiableResults.scopeDisclaimer}
          </p>
        </div>
      </section>

      {/* 11/12. Galería */}
      <section
        id="galeria"
        aria-labelledby="heading-galeria"
        className="scroll-mt-24"
      >
        <SectionHeading
          id="heading-galeria"
          eyebrow={
            caseStudy.securityEvolution ? "12 · Galería" : "11 · Galería"
          }
          title={`Capturas reales de ${caseStudy.shortName}`}
          compact
        />

        <CaseStudyGallery
          projectName={caseStudy.shortName}
          screenshots={caseStudy.screenshots}
          note={caseStudy.galleryNote}
        />
      </section>
    </div>
  );
}
