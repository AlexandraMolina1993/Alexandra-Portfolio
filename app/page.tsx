import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { SITE_IDENTITY } from "@/data/profile";
import {
  buildAbsoluteUrl,
  buildCanonicalAlternates,
  HOME_SOCIAL_IMAGE,
  SITE_LOCALE,
} from "@/lib/seo";

const HOME_TITLE = `${SITE_IDENTITY.fullName} | ${SITE_IDENTITY.presentation}`;
const HOME_URL = buildAbsoluteUrl("/");
const HOME_ALTERNATES = buildCanonicalAlternates("/");

/**
 * Metadata específica de la página principal.
 * La imagen social dedicada (`public/images/og-image.png`, 1200×630) se activa
 * automáticamente mediante `HOME_SOCIAL_IMAGE` al configurar `NEXT_PUBLIC_SITE_URL`,
 * evitando resolver URLs relativas contra `http://localhost:3000` en modo provisional.
 */
export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: SITE_IDENTITY.metadataDescription,
  ...(HOME_ALTERNATES ? { alternates: HOME_ALTERNATES } : {}),
  openGraph: {
    title: HOME_TITLE,
    description: SITE_IDENTITY.metadataDescription,
    siteName: SITE_IDENTITY.fullName,
    locale: SITE_LOCALE.openGraph,
    type: "website",
    ...(HOME_URL ? { url: HOME_URL } : {}),
    ...(HOME_SOCIAL_IMAGE ? { images: [HOME_SOCIAL_IMAGE] } : {}),
  },
  twitter: {
    card: HOME_SOCIAL_IMAGE ? "summary_large_image" : "summary",
    title: HOME_TITLE,
    description: SITE_IDENTITY.metadataDescription,
    ...(HOME_SOCIAL_IMAGE ? { images: [HOME_SOCIAL_IMAGE] } : {}),
  },
};

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink-primary">
      <Navbar />

      <main
        id="contenido-principal"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <HeroSection />
        <AboutSection />
        <TechnologiesSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
