import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Layers, Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SocialChannelIcon } from "@/components/ui/SocialChannelIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  CONFIRMED_SOCIAL_LINKS,
  CV_DOCUMENT,
  SITE_IDENTITY,
} from "@/data/profile";
import { FEATURED_PROJECTS } from "@/data/projects";

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Columna principal de presentación */}
          <div className="animate-fade-up space-y-7 lg:col-span-7">
            <StatusBadge showDot tone="accent">
              {SITE_IDENTITY.presentation}
            </StatusBadge>

            <div className="space-y-4">
              <div className="space-y-2.5">
                <h1
                  id="hero-heading"
                  className="text-4xl font-semibold tracking-tight text-ink-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                >
                  {SITE_IDENTITY.fullName}
                </h1>
                <p className="font-mono text-sm tracking-[0.12em] text-accent sm:text-base">
                  {SITE_IDENTITY.professionalTitle}
                </p>
              </div>

              <p className="max-w-xl text-lg leading-relaxed text-ink-primary/90 sm:text-xl">
                {SITE_IDENTITY.heroTagline}
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {SITE_IDENTITY.shortBio}
              </p>
            </div>

            {/* Acciones principales */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#proyectos"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-primary px-5 py-3 text-sm font-semibold text-canvas transition-colors duration-200 hover:bg-white focus-visible:bg-white"
              >
                <span>Explorar proyectos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CV_DOCUMENT.href}
                download={CV_DOCUMENT.fileName}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-accent/35 bg-accent/10 px-5 py-3 text-sm font-medium text-ink-primary transition-colors duration-200 hover:border-accent/60 hover:bg-accent/15 focus-visible:border-accent/70 focus-visible:bg-accent/15"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{CV_DOCUMENT.label}</span>
                <span className="sr-only"> (archivo PDF)</span>
              </a>

              <a
                href="#contacto"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/14 bg-surface px-5 py-3 text-sm font-medium text-ink-primary transition-colors duration-200 hover:border-white/28 hover:bg-surface-hover focus-visible:border-accent/60 focus-visible:bg-surface-hover"
              >
                <Mail className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                <span>Contactar</span>
              </a>
            </div>

            {/* Enlaces profesionales a LinkedIn y GitHub */}
            {CONFIRMED_SOCIAL_LINKS.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {CONFIRMED_SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 rounded-md border border-white/[0.1] bg-surface/80 px-4 py-2.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-accent/45 hover:bg-surface-hover hover:text-ink-primary focus-visible:border-accent/60 focus-visible:bg-surface-hover focus-visible:text-ink-primary"
                  >
                    <SocialChannelIcon id={link.id} />
                    <span>{link.label}</span>
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Tarjeta de perfil técnico con fotografía profesional */}
          <div className="animate-fade-up-delay lg:col-span-5">
            <div className="bg-grid-subtle relative overflow-hidden rounded-xl border border-white/[0.09] bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-4 border-b border-white/[0.08] pb-6 sm:gap-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-accent/30 bg-canvas/80 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-28 sm:w-28">
                  <Image
                    src={SITE_IDENTITY.profilePhoto.src}
                    alt={SITE_IDENTITY.profilePhoto.alt}
                    width={SITE_IDENTITY.profilePhoto.width}
                    height={SITE_IDENTITY.profilePhoto.height}
                    priority
                    sizes="(max-width: 640px) 96px, 112px"
                    className="h-full w-full rounded-full object-cover object-center"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                    Perfil técnico
                  </p>
                  <p className="text-base font-semibold tracking-tight text-ink-primary">
                    {SITE_IDENTITY.fullName}
                  </p>
                  <p className="text-xs leading-snug text-ink-secondary">
                    Software &amp; Arquitectura Web
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                    Áreas de enfoque
                  </p>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {SITE_IDENTITY.focusAreas.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-center gap-2.5 rounded-md border border-white/[0.06] bg-canvas/70 px-3 py-2 text-xs text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                      Proyectos destacados
                    </span>
                    <Layers className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    {FEATURED_PROJECTS.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/proyectos/${project.slug}`}
                        className="group flex min-h-11 items-center justify-between rounded-md border border-white/[0.06] bg-canvas/50 px-3.5 py-2.5 transition-colors hover:border-white/[0.16] hover:bg-surface-hover"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-accent">
                            {project.indexLabel}
                          </span>
                          <span className="text-sm font-medium text-ink-primary">
                            {project.shortName}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-ink-muted transition-colors group-hover:text-ink-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
