import type { Metadata } from "next";
import { CASE_STUDIES, type CaseStudySlug } from "@/data/case-studies";
import type { ProjectScreenshot } from "@/data/projects";

/**
 * Configuración centralizada de SEO y dominio público del portfolio.
 *
 * Estado provisional (Etapa 5-B1):
 * Actualmente NO existe un dominio propio confirmado.
 * Cuando se registre el dominio definitivo, configurarlo únicamente mediante
 * la variable de entorno pública `NEXT_PUBLIC_SITE_URL` (por ejemplo:
 * `NEXT_PUBLIC_SITE_URL=https://TU-DOMINIO.com`) o asignarlo en `FALLBACK_PUBLIC_SITE_URL`.
 *
 * Mientras no exista un dominio público válido:
 * - No se define `metadataBase` con dominios ficticios ni `localhost`.
 * - No se emiten etiquetas `canonical` apuntando a `localhost`.
 * - No se generan URLs públicas incorrectas para imágenes Open Graph / Twitter.
 * - `/sitemap.xml` se genera vacío (sin URLs inventadas) y `/robots.txt` omite la línea `Sitemap:`.
 */
const FALLBACK_PUBLIC_SITE_URL: string | null = null;

const LOCAL_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "::1",
  "[::1]",
]);

function normalizePublicSiteUrl(rawUrl: string | null | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);

    if (parsed.protocol !== "https:") {
      return null;
    }

    const hostname = parsed.hostname.toLowerCase();
    if (
      LOCAL_HOSTNAMES.has(hostname) ||
      hostname.endsWith(".local") ||
      hostname.endsWith(".localhost")
    ) {
      return null;
    }

    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Origen público confirmado (sin barra final), o `null` mientras no exista dominio.
 */
export const PUBLIC_SITE_URL: string | null = normalizePublicSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_PUBLIC_SITE_URL
);

/**
 * Instancia `URL` para `metadataBase` en `app/layout.tsx`, definida únicamente
 * cuando existe un dominio público válido.
 */
export const SITE_METADATA_BASE: URL | undefined = PUBLIC_SITE_URL
  ? new URL(PUBLIC_SITE_URL)
  : undefined;

export const SITE_LOCALE = {
  htmlLang: "es-AR",
  openGraph: "es_AR",
} as const;

export interface PublicSiteRoute {
  path: string;
  changeFrequency: "monthly" | "yearly";
  priority: number;
}

/**
 * Únicas rutas públicas existentes y verificadas del portfolio.
 */
export const VERIFIED_PUBLIC_ROUTES: readonly PublicSiteRoute[] = [
  {
    path: "/",
    changeFrequency: "monthly",
    priority: 1,
  },
  ...CASE_STUDIES.map((caseStudy) => ({
    path: `/proyectos/${caseStudy.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  })),
];

/**
 * Construye una URL absoluta válida únicamente si existe un dominio público configurado.
 * Si aún no hay dominio, devuelve `undefined` para evitar referencias a `localhost` o dominios ficticios.
 */
export function buildAbsoluteUrl(pathname: string): string | undefined {
  if (!PUBLIC_SITE_URL) {
    return undefined;
  }

  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return normalizedPath === "/"
    ? PUBLIC_SITE_URL
    : `${PUBLIC_SITE_URL}${normalizedPath}`;
}

/**
 * Construye el objeto `alternates.canonical` únicamente cuando existe un dominio público real.
 */
export function buildCanonicalAlternates(
  pathname: string
): Metadata["alternates"] | undefined {
  const canonical = buildAbsoluteUrl(pathname);
  if (!canonical) {
    return undefined;
  }

  return { canonical };
}

export interface SocialImageDescriptor {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Imagen Open Graph / Twitter Card dedicada para la portada (`1200×630`).
 * Se resuelve a URL absoluta mediante `buildSocialImage` únicamente cuando
 * existe un dominio público válido en `NEXT_PUBLIC_SITE_URL`.
 */
export const HOME_OG_IMAGE_ASSET = {
  src: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "Portfolio profesional de Alexandra Gabriela Molina — Desarrollo de Software, Full Stack Developer, con vistas reales de los proyectos PeritoIA y Salita Feliz",
} as const;

/**
 * Imágenes Open Graph / Twitter Card dedicadas (`1200×630`, 1.90:1) para cada caso de estudio.
 * Conservan intactas las capturas reales originales en `public/images/projects/` y añaden
 * encuadre editorial coherente con `og-image.png` y aclaración de datos ficticios de demostración.
 */
export const CASE_STUDY_OG_IMAGE_ASSETS: Record<
  CaseStudySlug,
  Pick<ProjectScreenshot, "src" | "width" | "height" | "alt">
> = {
  peritoia: {
    src: "/images/og-peritoia.png",
    width: 1200,
    height: 630,
    alt: "Caso de estudio de PeritoIA en el portfolio de Alexandra Gabriela Molina: panel principal del rol administrador con datos ficticios de demostración",
  },
  "salita-feliz": {
    src: "/images/og-salita-feliz.png",
    width: 1200,
    height: 630,
    alt: "Caso de estudio de Salita Feliz en el portfolio de Alexandra Gabriela Molina: panel de control general del sistema de vacunación con datos ficticios de demostración",
  },
};

/**
 * Resuelve la imagen social dedicada de un caso de estudio a URL absoluta únicamente
 * cuando existe un dominio público configurado en `NEXT_PUBLIC_SITE_URL`.
 */
export function getCaseStudySocialImage(
  slug: CaseStudySlug
): SocialImageDescriptor | undefined {
  return buildSocialImage(CASE_STUDY_OG_IMAGE_ASSETS[slug]);
}

/**
 * Construye el descriptor de imagen Open Graph / Twitter con URL absoluta únicamente
 * cuando existe un dominio público configurado. Evita que Next.js resuelva rutas
 * relativas contra `http://localhost:3000`.
 */
export function buildSocialImage(
  screenshot: Pick<ProjectScreenshot, "src" | "width" | "height" | "alt"> | undefined
): SocialImageDescriptor | undefined {
  if (!screenshot) {
    return undefined;
  }

  const absoluteUrl = buildAbsoluteUrl(screenshot.src);
  if (!absoluteUrl) {
    return undefined;
  }

  return {
    url: absoluteUrl,
    width: screenshot.width,
    height: screenshot.height,
    alt: screenshot.alt,
  };
}

/**
 * Descriptor de imagen social de la página principal listo para Open Graph y Twitter Cards.
 * Permanece `undefined` mientras no exista un dominio público definitivo (`NEXT_PUBLIC_SITE_URL`),
 * evitando referencias a `localhost` en los metadatos compilados.
 */
export const HOME_SOCIAL_IMAGE: SocialImageDescriptor | undefined =
  buildSocialImage(HOME_OG_IMAGE_ASSET);
