# Configuración SEO Técnica Provisional — Etapa 5-B1

**Proyecto:** Portfolio profesional de Alexandra Gabriela Molina (`Alexandra-Portfolio`)  
**Estado actual:** **Provisional (sin dominio propio ni publicación activa)**  
**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS

> **Nota importante:** Todos los ejemplos con `https://TU-DOMINIO.com` incluidos en este documento son **marcadores de posición (placeholders) ilustrativos**. NO corresponden a un dominio real ni están configurados en el código fuente.

---

## 1. Qué configuraciones SEO se implementaron

1. **Configuración centralizada de dominio y utilidades SEO (`lib/seo.ts`):**
   - Punto único de configuración para el dominio público futuro mediante la variable de entorno `NEXT_PUBLIC_SITE_URL` (con `FALLBACK_PUBLIC_SITE_URL = null`).
   - Validación estricta que rechaza URLs inválidas y bloquea explícitamente `localhost`, `127.0.0.1`, `0.0.0.0`, `::1`, `.local` y `.localhost` para evitar filtraciones en metadatos públicos.
   - Helpers centralizados:
     - `SITE_METADATA_BASE`: objeto `URL` para `metadataBase`, solo definido cuando existe un dominio válido.
     - `buildAbsoluteUrl(pathname)`: construye URLs absolutas solo si existe dominio público; devuelve `undefined` en modo provisional.
     - `buildCanonicalAlternates(pathname)`: genera `alternates.canonical` solo cuando hay dominio público.
     - `buildSocialImage(screenshot)`: construye descriptores de imagen social con URL absoluta solo si existe dominio público, evitando que Next.js resuelva rutas relativas contra `http://localhost:3000`.
     - `HOME_OG_IMAGE_ASSET` y `HOME_SOCIAL_IMAGE`: referencian la imagen Open Graph dedicada de la portada (`public/images/og-image.png`, `1200×630 px`) y la resuelven a URL absoluta únicamente cuando `NEXT_PUBLIC_SITE_URL` contiene un dominio HTTPS público válido.
     - `VERIFIED_PUBLIC_ROUTES`: listado centralizado de las únicas rutas públicas verificadas (`/`, `/proyectos/peritoia`, `/proyectos/salita-feliz`).

2. **Metadata global (`app/layout.tsx`):**
   - Título global (`Alexandra Gabriela Molina | Desarrolladora de Software`) y plantilla (`%s | Alexandra Gabriela Molina`).
   - Descripción profesional alineada con la identidad confirmada en `data/profile.ts`.
   - Idioma y localización configurados para español de Argentina: `<html lang="es-AR">` y Open Graph `locale: "es_AR"`.
   - Open Graph global (`title`, `description`, `siteName`, `locale`, `type: "website"`, más `url` e `images` condicionales al dominio futuro).
   - Twitter Cards explícitas (`card: "summary"` en modo provisional sin dominio; pasa automáticamente a `"summary_large_image"` con `public/images/og-image.png` al definir `NEXT_PUBLIC_SITE_URL`).
   - Directivas `robots` y `googleBot` (`index: true`, `follow: true`).
   - `metadataBase` condicional: omitido mientras no exista dominio propio.

3. **Metadata específica de la página principal (`app/page.tsx`):**
   - `title.absolute`, `description`, `openGraph` y `twitter` explícitos.
   - `alternates.canonical` y `openGraph.url` condicionales al dominio futuro.
   - Imagen Open Graph dedicada ya disponible en `public/images/og-image.png` (`1200×630 px`) y conectada mediante `HOME_SOCIAL_IMAGE`; sus metadatos (`og:image`, `twitter:image`) se omiten intencionalmente en modo provisional mientras no exista `NEXT_PUBLIC_SITE_URL`, evitando resolver rutas contra `http://localhost:3000`.

4. **Metadata individual de los casos de estudio (`app/proyectos/[slug]/page.tsx`):**
   - Metadatos propios por proyecto (`PeritoIA` y `Salita Feliz`) a partir de `data/case-studies.ts`.
   - Corrección del problema detectado en la Etapa 5-A: se eliminó la resolución automática de `/images/projects/...` contra `http://localhost:3000`.
   - Open Graph (`type: "article"`, `locale: "es_AR"`, `siteName`) y Twitter Cards explícitas (`card: "summary"` mientras no haya imagen absoluta; pasa automáticamente a `"summary_large_image"` con la captura principal del proyecto en cuanto exista un dominio público).
   - En slugs inexistentes, `robots: { index: false, follow: false }`.

5. **Sitemap nativo (`app/sitemap.ts`):**
   - Implementado mediante la convención nativa de Next.js 16 (`MetadataRoute.Sitemap`).
   - Contempla únicamente las 3 rutas públicas verificadas: `/`, `/proyectos/peritoia` y `/proyectos/salita-feliz`.
   - En estado provisional (sin dominio), devuelve `[]` generando un XML válido (`<urlset ...></urlset>`) sin inventar dominios ni incluir `localhost`.

6. **Robots nativo (`app/robots.ts`):**
   - Implementado mediante `MetadataRoute.Robots`.
   - Permite el rastreo público (`User-Agent: *` / `Allow: /`) sin bloquear recursos del sitio.
   - Omite la directiva `Sitemap:` mientras no exista un dominio público válido; la agrega automáticamente cuando se configure.

---

## 2. Qué queda pendiente por no tener dominio definitivo

Mientras no exista un dominio propio ni publicación en producción:

- `metadataBase` permanece sin definir (intencionalmente).
- No se emiten etiquetas `<link rel="canonical">`.
- No se emiten `og:url`, `og:image` ni `twitter:image` (evitando URLs con `localhost` o dominios ficticios).
- `/sitemap.xml` se sirve en formato XML válido pero sin entradas `<url>` hasta definir el dominio base.
- `/robots.txt` no incluye todavía la línea `Sitemap:`.
- La imagen Open Graph dedicada de la página principal ya existe en `public/images/og-image.png` (`1200×630 px`) y está integrada en `lib/seo.ts`, `app/layout.tsx` y `app/page.tsx`; únicamente permanece inactiva en el HTML compilado hasta configurar `NEXT_PUBLIC_SITE_URL` con un dominio HTTPS definitivo.
- **El sitio todavía NO está listo para indexación pública** hasta contar con dominio definitivo, despliegue en HTTPS y verificación posterior.

---

## 3. Dónde colocar el dominio definitivo

No es necesario editar múltiples archivos. Todo está centralizado en:

- Archivo de configuración: `lib/seo.ts`
- Plantilla de referencia sin secretos: `.env.example`
- Variable de entorno recomendada: `NEXT_PUBLIC_SITE_URL`

### Opción recomendada (variable de entorno en el entorno de publicación)

Configurar en el proveedor de hosting elegido (sin depender de un proveedor específico) o en un archivo `.env.production.local` (no versionado), exigiendo protocolo `https://` y sin host local:

```env
# EJEMPLO — reemplazar por el dominio real definitivo (NO usar literalmente)
NEXT_PUBLIC_SITE_URL=https://TU-DOMINIO.com
```

### Alternativa en código (si se prefiere fijarlo en repositorio)

En `lib/seo.ts`, actualizar únicamente la constante:

```ts
// EJEMPLO — reemplazar por el dominio real definitivo (NO usar literalmente)
const FALLBACK_PUBLIC_SITE_URL: string | null = "https://TU-DOMINIO.com";
```

---

## 4. Cómo se activan `metadataBase` y las URLs canónicas

Al configurar un dominio público válido (con protocolo `https://` y sin host local) en `NEXT_PUBLIC_SITE_URL`:

1. `PUBLIC_SITE_URL` toma el origen normalizado (por ejemplo, `https://TU-DOMINIO.com`, sin barra final).
2. `SITE_METADATA_BASE` se activa automáticamente en `app/layout.tsx`.
3. `buildCanonicalAlternates(...)` emite automáticamente:
   - `/` → `<link rel="canonical" href="https://TU-DOMINIO.com" />`
   - `/proyectos/peritoia` → `<link rel="canonical" href="https://TU-DOMINIO.com/proyectos/peritoia" />`
   - `/proyectos/salita-feliz` → `<link rel="canonical" href="https://TU-DOMINIO.com/proyectos/salita-feliz" />`
4. `buildSocialImage(...)` y `HOME_SOCIAL_IMAGE` activan automáticamente `og:image`, `twitter:image` y `twitter:card="summary_large_image"` tanto en la portada (`/`, usando `public/images/og-image.png`) como en `/proyectos/peritoia` y `/proyectos/salita-feliz` (usando las capturas reales en `public/images/projects/`).

### Imagen social de la Home (`/`)

La imagen Open Graph dedicada de la portada ya se encuentra disponible en `public/images/og-image.png` (`1200×630 px`) y vinculada en `lib/seo.ts` (`HOME_OG_IMAGE_ASSET` / `HOME_SOCIAL_IMAGE`), `app/layout.tsx` y `app/page.tsx`. No requiere cambios adicionales de código: se emitirá automáticamente con URL absoluta HTTPS en cuanto se configure `NEXT_PUBLIC_SITE_URL` en producción.

---

## 5. Cómo verificar Open Graph y Twitter Cards

1. **Verificación local del HTML compilado (después de compilar con `NEXT_PUBLIC_SITE_URL` configurado):**
   - Ejecutar `npm run build` y `npm run start`.
   - Inspeccionar el `<head>` de `/`, `/proyectos/peritoia` y `/proyectos/salita-feliz` comprobando:
     - `og:title`, `og:description`, `og:locale="es_AR"`, `og:type`, `og:url`, `og:image`.
     - `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
     - `<link rel="canonical" href="https://TU-DOMINIO.com/...">`.
     - Ausencia total de referencias a `localhost`.
2. **Verificación pública tras el despliegue en HTTPS:**
   - **LinkedIn Post Inspector:** validar la vista previa de `https://TU-DOMINIO.com`, `https://TU-DOMINIO.com/proyectos/peritoia` y `https://TU-DOMINIO.com/proyectos/salita-feliz`.
   - **OpenGraph / Social Preview Debugger** o validación directa compartiendo enlaces en un chat de prueba (WhatsApp/Slack/X).

---

## 6. Cómo verificar `sitemap.xml` y `robots.txt`

### En modo provisional (actual, sin dominio)
- `GET /sitemap.xml` → HTTP `200`, `Content-Type: application/xml`:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  </urlset>
  ```
- `GET /robots.txt` → HTTP `200`, `Content-Type: text/plain`:
  ```txt
  User-Agent: *
  Allow: /
  ```

### Con dominio definitivo configurado (`NEXT_PUBLIC_SITE_URL=https://TU-DOMINIO.com`)
- `GET https://TU-DOMINIO.com/sitemap.xml` deberá listar exactamente las 3 URLs públicas:
  - `https://TU-DOMINIO.com`
  - `https://TU-DOMINIO.com/proyectos/peritoia`
  - `https://TU-DOMINIO.com/proyectos/salita-feliz`
- `GET https://TU-DOMINIO.com/robots.txt` deberá mostrar:
  ```txt
  User-Agent: *
  Allow: /

  Sitemap: https://TU-DOMINIO.com/sitemap.xml
  ```

---

## 7. Checklist de pasos al publicar el portfolio

1. Registrar y configurar el dominio definitivo con certificado HTTPS activo.
2. Definir `NEXT_PUBLIC_SITE_URL=https://TU-DOMINIO.com` en el entorno de compilación/despliegue.
3. Verificar en el HTML compilado que la imagen Open Graph dedicada de la portada (`public/images/og-image.png`, `1200×630 px`, ya conectada mediante `HOME_SOCIAL_IMAGE` en `lib/seo.ts`) y las imágenes sociales de los casos de estudio se resuelvan con URL absoluta HTTPS.
4. Ejecutar `npm run typecheck`, `npm run lint` y `npm run build` con la variable de dominio activa.
5. Verificar en producción que `/`, `/proyectos/peritoia`, `/proyectos/salita-feliz`, `/sitemap.xml` y `/robots.txt` respondan HTTP 200 con URLs absolutas del dominio real y cero referencias a `localhost`.
6. Validar vistas previas sociales (LinkedIn, X, Open Graph).
7. Dar de alta la propiedad en Google Search Console y enviar `https://TU-DOMINIO.com/sitemap.xml`.
