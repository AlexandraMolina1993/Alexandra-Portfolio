import type { MetadataRoute } from "next";
import { buildAbsoluteUrl } from "@/lib/seo";

/**
 * Archivo `robots.txt` nativo de Next.js 16 (`/robots.txt`).
 *
 * Permite el rastreo de las rutas públicas sin bloquear recursos estáticos.
 * La directiva `Sitemap:` se incluye únicamente cuando existe un dominio
 * público confirmado en la configuración centralizada (`lib/seo.ts`).
 */
export default function robots(): MetadataRoute.Robots {
  const sitemapUrl = buildAbsoluteUrl("/sitemap.xml");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(sitemapUrl ? { sitemap: sitemapUrl } : {}),
  };
}
