import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SITE_IDENTITY } from "@/data/profile";
import { SITE_LOCALE } from "@/lib/seo";

const NOT_FOUND_TITLE = `Página no encontrada | ${SITE_IDENTITY.fullName}`;
const NOT_FOUND_DESCRIPTION =
  "La página que estás buscando no existe o fue movida.";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: NOT_FOUND_DESCRIPTION,
  openGraph: {
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
    siteName: SITE_IDENTITY.fullName,
    locale: SITE_LOCALE.openGraph,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink-primary">
      <Navbar />

      <main
        id="contenido-principal"
        className="bg-grid-subtle flex flex-1 items-center py-20 sm:py-28"
      >
        <Container>
          <div className="mx-auto max-w-2xl rounded-xl border border-white/[0.09] bg-surface/95 p-8 sm:p-12">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <StatusBadge showDot tone="accent">
                  Error 404
                </StatusBadge>
                <span
                  aria-hidden="true"
                  className="select-none font-mono text-4xl font-semibold tracking-tight text-white/[0.14] sm:text-5xl"
                >
                  404
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
                  Página no encontrada
                </h1>
                <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                  La página que estás buscando no existe o fue movida.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-lg bg-ink-primary px-5 py-3 text-sm font-semibold text-canvas transition-colors duration-200 hover:bg-white focus-visible:bg-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Volver al inicio</span>
                </Link>

                <Link
                  href="/#proyectos"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-canvas/80 px-5 py-3 text-sm font-medium text-ink-primary transition-colors duration-200 hover:border-white/28 hover:bg-surface-hover focus-visible:border-accent/60 focus-visible:bg-surface-hover"
                >
                  <span>Explorar proyectos</span>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
