import type { MetadataRoute } from "next";
import {
  buildAbsoluteUrl,
  PUBLIC_SITE_URL,
  VERIFIED_PUBLIC_ROUTES,
} from "@/lib/seo";

/**
 * Sitemap XML nativo de Next.js 16 (`/sitemap.xml`).
 *
 * Mientras no exista un dominio público confirmado (`PUBLIC_SITE_URL === null`),
 * devuelve un arreglo vacío para generar un XML válido sin inventar dominios
 * ni exponer `http://localhost:3000`.
 *
 * Al configurar `NEXT_PUBLIC_SITE_URL` en el futuro, genera automáticamente
 * las entradas de las rutas públicas verificadas:
 * - `/`
 * - `/proyectos/peritoia`
 * - `/proyectos/salita-feliz`
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!PUBLIC_SITE_URL) {
    return [];
  }

  const lastModified = new Date();

  return VERIFIED_PUBLIC_ROUTES.flatMap((route) => {
    const url = buildAbsoluteUrl(route.path);
    if (!url) {
      return [];
    }

    return [
      {
        url,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      },
    ];
  });
}
