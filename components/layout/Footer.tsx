import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SocialChannelIcon } from "@/components/ui/SocialChannelIcon";
import {
  CONFIRMED_CONTACT_CHANNELS,
  NAV_ITEMS,
  SITE_IDENTITY,
} from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-canvas py-10 sm:py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded border border-white/12 bg-surface font-mono text-[10px] font-semibold text-ink-primary"
              >
                {SITE_IDENTITY.initials}
              </span>
              <p className="text-sm font-medium text-ink-primary">
                {SITE_IDENTITY.fullName}
              </p>
            </div>
            <p className="text-xs text-ink-muted">
              {SITE_IDENTITY.presentation} · {SITE_IDENTITY.professionalTitle}
            </p>
          </div>

          <nav
            aria-label="Navegación secundaria"
            className="flex flex-wrap items-center gap-1.5"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-md px-2.5 py-2 text-sm text-ink-secondary transition-colors duration-200 hover:bg-white/[0.04] hover:text-ink-primary focus-visible:text-ink-primary md:text-xs"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-md border border-white/[0.09] bg-surface px-3.5 py-2.5 font-mono text-xs text-ink-secondary transition-colors duration-200 hover:border-white/24 hover:bg-surface-hover hover:text-ink-primary focus-visible:border-accent/60 focus-visible:bg-surface-hover focus-visible:text-ink-primary"
          >
            <span>Volver al inicio</span>
            <span className="sr-only"> (página principal)</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {CONFIRMED_CONTACT_CHANNELS.length > 0 ? (
          <nav
            aria-label="Enlaces profesionales y contacto"
            className="mt-7 border-t border-white/[0.06] pt-6"
          >
            <ul className="flex flex-wrap items-center gap-2.5">
              {CONFIRMED_CONTACT_CHANNELS.map((channel) => {
                const isExternal = channel.id !== "email";
                return (
                  <li key={channel.id} className="max-w-full">
                    <a
                      href={channel.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group inline-flex min-h-11 max-w-full items-center gap-2 rounded-md border border-white/[0.09] bg-surface px-3.5 py-2.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-accent/45 hover:bg-surface-hover hover:text-ink-primary focus-visible:border-accent/60 focus-visible:bg-surface-hover focus-visible:text-ink-primary"
                    >
                      <SocialChannelIcon id={channel.id} className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span className="break-all">
                        {channel.id === "email" ? channel.value : channel.label}
                      </span>
                      {isExternal ? (
                        <>
                          <span className="sr-only"> (se abre en una pestaña nueva)</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-primary"
                            aria-hidden="true"
                          />
                        </>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}

        <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Portfolio profesional · Arquitectura y desarrollo de software</p>
          <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </Container>
    </footer>
  );
}
