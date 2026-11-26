# Informe Final — Etapa 8-B (Auditoría SEO Post-Deployment)

**Proyecto:** Portfolio profesional de Alexandra Gabriela Molina (`Alexandra-Portfolio/portfolio/`)  
**Repositorio GitHub:** https://github.com/AlexandraMolina1993/Alexandra-Portfolio  
**Dominio de producción auditado:** https://alexandra-portfolio-roan.vercel.app  
**Variable de entorno en Production:** `NEXT_PUBLIC_SITE_URL=https://alexandra-portfolio-roan.vercel.app`  
**Fecha y hora de auditoría:** 26 de noviembre de 2026 (`21:33:57 UTC` / `18:33:57 ART`)  
**Commit verificado (`main`):** `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28` (`Initial commit: Alexandra Portfolio`)  
**Dictamen final:** **APTO**

---

## 1. Resumen ejecutivo

Se ejecutó la auditoría SEO integral sobre el deployment activo en producción de **Vercel** (`https://alexandra-portfolio-roan.vercel.app`), verificando en vivo las respuestas HTTP, encabezados de seguridad, metadatos `metadataBase`, `canonical`, Open Graph, Twitter Cards, imágenes sociales, `/sitemap.xml`, `/robots.txt`, las rutas principales, los dos casos de estudio y el manejo de errores `404`.

**Todas las verificaciones obligatorias resultaron aprobadas (`10/10`) sin errores críticos ni referencias a `localhost` ni dominios provisionales.** No se modificó ningún archivo del código fuente, no se crearon commits, no se alteraron variables de entorno ni se ejecutaron despliegues adicionales.

| # | Verificación | Estado | Evidencia resumida |
| :-: | :--- | :---: | :--- |
| 1 | Deployment activo y commit | **APROBADO** | Vercel activo (`HTTP 200`, `HTTP 308 → HTTPS`, build `2026-11-26T21:28:02.581Z`), commit único en `main`: `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28` (estado combinado GitHub: `success`). |
| 2 | `metadataBase` y `canonical` en `/` | **APROBADO** | `<link rel="canonical" href="https://alexandra-portfolio-roan.vercel.app" />` + resolución absoluta consistente en todas las rutas. |
| 3 | Open Graph (`og:*`) | **APROBADO** | `og:title`, `og:description`, `og:url`, `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`, `og:site_name`, `og:locale` y `og:type` válidos en `/`, `/proyectos/peritoia` y `/proyectos/salita-feliz`. |
| 4 | Twitter Cards (`twitter:*`) | **APROBADO** | `twitter:card="summary_large_image"` con título, descripción, imagen absoluta, dimensiones y `alt` en las 3 rutas indexables; `summary` sin imagen heredada en 404. |
| 5 | Imágenes sociales en dominio definitivo | **APROBADO** | Las 3 imágenes sociales apuntan a `https://alexandra-portfolio-roan.vercel.app/...` y responden `HTTP 200` (`image/png`) con dimensiones exactas verificadas en cabecera PNG. |
| 6 | `/sitemap.xml` | **APROBADO** | `HTTP 200` (`application/xml`), exactamente 3 URLs absolutas HTTPS del dominio definitivo (`0` referencias a `localhost`). |
| 7 | `/robots.txt` | **APROBADO** | `HTTP 200` (`text/plain; charset=utf-8`), `User-Agent: *`, `Allow: /` y `Sitemap: https://alexandra-portfolio-roan.vercel.app/sitemap.xml`. |
| 8 | Ausencia de URLs `localhost` | **APROBADO** | `0` ocurrencias de `localhost`, `127.0.0.1`, `0.0.0.0` ni del subdominio no asignado `alexandra-portfolio.vercel.app` en HTML, sitemap y robots. |
| 9 | Rutas principales y casos de estudio | **APROBADO** | `/`, `/proyectos/peritoia` y `/proyectos/salita-feliz` devuelven `HTTP 200`, `lang="es-AR"`, `<h1>` íntegros, `index, follow` y encabezados defensivos completos. |
| 10 | Funcionamiento de 404 | **APROBADO** | `/ruta-inexistente` y `/proyectos/inexistente` devuelven `HTTP 404`, `noindex, nofollow`, sin `canonical`, sin `og:url` y sin `og:image`/`twitter:image`. |

---

## 2. Evidencias detalladas por verificación

### 2.1. Deployment activo, HTTPS y commit desplegado
- **Redirección HTTP → HTTPS:**
  - `GET http://alexandra-portfolio-roan.vercel.app/` → **`HTTP 308`** con `Location: https://alexandra-portfolio-roan.vercel.app/` (`Server: Vercel`).
- **Infraestructura activa en Vercel:**
  - `Server: Vercel`, `x-vercel-id: gru1::...`, `x-vercel-cache: HIT` (en `/`) y `PRERENDER` (en `/proyectos/peritoia` y `/proyectos/salita-feliz`).
  - Timestamp de generación estática observado en `/sitemap.xml`: `2026-11-26T21:28:02.581Z` (`18:28:02 ART`), confirmando que el build de producción fue ejecutado ya con `NEXT_PUBLIC_SITE_URL=https://alexandra-portfolio-roan.vercel.app`.
- **Confirmación de commit:**
  - Copia local (`git rev-parse HEAD` en `portfolio/`): `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28`.
  - Rama `main` en GitHub (`GET /repos/AlexandraMolina1993/Alexandra-Portfolio/commits`): **`1` único commit total**, `sha: 1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28` (`Initial commit: Alexandra Portfolio`, fecha `2026-11-26T20:34:54Z`).
  - Estado combinado del commit en GitHub (`GET /commits/1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28/status`): `state: "success"` (`total_count: 1`).
  - *Nota técnica:* Vercel no expone el SHA del commit en cabeceras HTTP públicas ni en el HTML por seguridad; la correspondencia exacta con `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28` se valida por ser el único commit existente en `main`, su estado `success` y la coincidencia íntegra del HTML/metadatos compilados con `lib/seo.ts` y `app/`.

---

### 2.2. `metadataBase`, `canonical`, Open Graph y Twitter Cards

#### A. Página principal (`/`)
- **HTTP:** `200 OK` (`213.951` bytes, `lang="es-AR"`)
- **`<title>`:** `Alexandra Gabriela Molina | Desarrolladora de Software`
- **`<h1>`:** `Alexandra Gabriela Molina`
- **`<meta name="robots">`:** `index, follow`
- **`<link rel="canonical">`:** `https://alexandra-portfolio-roan.vercel.app`
- **Open Graph:**
  - `og:title`: `Alexandra Gabriela Molina | Desarrolladora de Software`
  - `og:description`: `Portfolio profesional de Alexandra Gabriela Molina, Desarrolladora de Software y Técnico Superior en Desarrollo de Software. Proyectos full-stack, arquitectura de software e integración aplicada de inteligencia artificial.`
  - `og:url`: `https://alexandra-portfolio-roan.vercel.app`
  - `og:site_name`: `Alexandra Gabriela Molina`
  - `og:locale`: `es_AR`
  - `og:type`: `website`
  - `og:image`: `https://alexandra-portfolio-roan.vercel.app/images/og-image.png`
  - `og:image:width`: `1200` · `og:image:height`: `630`
  - `og:image:alt`: `Portfolio profesional de Alexandra Gabriela Molina, Desarrolladora de Software, con vistas reales de los proyectos PeritoIA y Salita Feliz`
- **Twitter Cards:**
  - `twitter:card`: `summary_large_image`
  - `twitter:title`: `Alexandra Gabriela Molina | Desarrolladora de Software`
  - `twitter:description`: *(coincidente con `og:description`)*
  - `twitter:image`: `https://alexandra-portfolio-roan.vercel.app/images/og-image.png` (`1200 × 630`, `alt` completo)

#### B. Caso de estudio PeritoIA (`/proyectos/peritoia`)
- **HTTP:** `200 OK` (`277.247` bytes, `lang="es-AR"`, `x-vercel-cache: PRERENDER`)
- **`<title>`:** `PeritoIA — Caso de estudio técnico | Alexandra Gabriela Molina`
- **`<h1>`:** `PeritoIA — Plataforma Integral de Evaluación de Siniestros Vehiculares asistida por IA.`
- **`<meta name="robots">`:** `index, follow`
- **`<link rel="canonical">`:** `https://alexandra-portfolio-roan.vercel.app/proyectos/peritoia`
- **Open Graph:**
  - `og:title`: `PeritoIA — Caso de estudio técnico | Alexandra Gabriela Molina`
  - `og:url`: `https://alexandra-portfolio-roan.vercel.app/proyectos/peritoia`
  - `og:type`: `article` · `og:locale`: `es_AR` · `og:site_name`: `Alexandra Gabriela Molina`
  - `og:image`: `https://alexandra-portfolio-roan.vercel.app/images/projects/peritoia/dashboard-administrador.png` (`1552 × 827`, `alt` completo)
- **Twitter Cards:**
  - `twitter:card`: `summary_large_image`
  - `twitter:image`: `https://alexandra-portfolio-roan.vercel.app/images/projects/peritoia/dashboard-administrador.png` (`1552 × 827`, `alt` completo)

#### C. Caso de estudio Salita Feliz (`/proyectos/salita-feliz`)
- **HTTP:** `200 OK` (`301.925` bytes, `lang="es-AR"`, `x-vercel-cache: PRERENDER`)
- **`<title>`:** `Salita Feliz — Caso de estudio técnico | Alexandra Gabriela Molina`
- **`<h1>`:** `Salita Feliz — Sistema Integral de Gestión de Vacunación.`
- **`<meta name="robots">`:** `index, follow`
- **`<link rel="canonical">`:** `https://alexandra-portfolio-roan.vercel.app/proyectos/salita-feliz`
- **Open Graph:**
  - `og:title`: `Salita Feliz — Caso de estudio técnico | Alexandra Gabriela Molina`
  - `og:url`: `https://alexandra-portfolio-roan.vercel.app/proyectos/salita-feliz`
  - `og:type`: `article` · `og:locale`: `es_AR` · `og:site_name`: `Alexandra Gabriela Molina`
  - `og:image`: `https://alexandra-portfolio-roan.vercel.app/images/projects/salita-feliz/panel-control.png` (`1892 × 862`, `alt` completo)
- **Twitter Cards:**
  - `twitter:card`: `summary_large_image`
  - `twitter:image`: `https://alexandra-portfolio-roan.vercel.app/images/projects/salita-feliz/panel-control.png` (`1892 × 862`, `alt` completo)

---

### 2.3. Verificación de imágenes sociales e íconos en producción

Todas las imágenes sociales referenciadas en Open Graph / Twitter Cards utilizan el dominio definitivo `https://alexandra-portfolio-roan.vercel.app` y respondieron correctamente:

| Recurso | HTTP | Content-Type | Tamaño | Dimensiones reales |
| :--- | :---: | :--- | :---: | :---: |
| `/images/og-image.png` | `200` | `image/png` | `225.652` B | `1200 × 630` px |
| `/images/projects/peritoia/dashboard-administrador.png` | `200` | `image/png` | `85.944` B | `1552 × 827` px |
| `/images/projects/salita-feliz/panel-control.png` | `200` | `image/png` | `378.873` B | `1892 × 862` px |
| `/favicon.ico` | `200` | `image/vnd.microsoft.icon` | `1.150` B | — |
| `/icon.svg` | `200` | `image/svg+xml` | `454` B | SVG |
| `/apple-icon` | `200` | `image/png` | `4.401` B | `180 × 180` px |

---

### 2.4. Verificación de `/sitemap.xml` y `/robots.txt`

#### `/sitemap.xml` (`HTTP 200` · `application/xml`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>https://alexandra-portfolio-roan.vercel.app</loc>
<lastmod>2026-11-26T21:28:02.581Z</lastmod>
<changefreq>monthly</changefreq>
<priority>1</priority>
</url>
<url>
<loc>https://alexandra-portfolio-roan.vercel.app/proyectos/peritoia</loc>
<lastmod>2026-11-26T21:28:02.581Z</lastmod>
<changefreq>monthly</changefreq>
<priority>0.9</priority>
</url>
<url>
<loc>https://alexandra-portfolio-roan.vercel.app/proyectos/salita-feliz</loc>
<lastmod>2026-11-26T21:28:02.581Z</lastmod>
<changefreq>monthly</changefreq>
<priority>0.9</priority>
</url>
</urlset>
```

#### `/robots.txt` (`HTTP 200` · `text/plain; charset=utf-8`)
```txt
User-Agent: *
Allow: /

Sitemap: https://alexandra-portfolio-roan.vercel.app/sitemap.xml
```

---

### 2.5. Verificación de ausencia de `localhost` y dominios erróneos

Se inspeccionó el cuerpo completo de `/`, `/proyectos/peritoia`, `/proyectos/salita-feliz`, `/ruta-inexistente`, `/proyectos/inexistente`, `/sitemap.xml` y `/robots.txt`:
- Referencias a `localhost`, `127.0.0.1` o `0.0.0.0`: **`0`**
- Referencias al dominio propuesto no asignado (`alexandra-portfolio.vercel.app` sin `-roan`): **`0`**

---

### 2.6. Verificación de página 404 (`/ruta-inexistente` y `/proyectos/inexistente`)

Ambas rutas devolvieron exactamente la misma respuesta controlada:
- **HTTP:** **`404 Not Found`** (`50.458` bytes, `lang="es-AR"`)
- **`<title>`:** `Página no encontrada | Alexandra Gabriela Molina`
- **`<h1>`:** `Página no encontrada`
- **Descripción:** `La página que estás buscando no existe o fue movida.`
- **`<link rel="canonical">`:** ausente (`0` etiquetas — correcto para 404).
- **Open Graph / Twitter:** `og:title`, `og:description`, `og:site_name`, `og:locale`, `og:type="website"`, `twitter:card="summary"`, **sin `og:url`, sin `og:image` y sin `twitter:image`** (no hereda la imagen social de portada).
- **Directivas `robots`:** `<meta name="robots" content="noindex" />` y `<meta name="robots" content="noindex, nofollow" />`.

---

### 2.7. Encabezados HTTP defensivos observados en producción

En todas las rutas públicas, `/sitemap.xml`, `/robots.txt` y respuestas `404` se confirmaron los encabezados de seguridad:
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` *(emitido nativamente por Vercel)*
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-Powered-By`: **ausente** (`poweredByHeader: false` activo)

---

## 3. Errores y observaciones

- **Errores críticos o bloqueantes:** **Ninguno (`0`).**
- **Observación menor no bloqueante (informativa):**
  - En las rutas `404`, Next.js App Router inserta automáticamente `<meta name="robots" content="noindex" />` adicional junto al `<meta name="robots" content="noindex, nofollow" />` definido en `app/not-found.tsx`. Los motores de búsqueda combinan ambas directivas aplicando la política más restrictiva (`noindex, nofollow`), por lo que no afecta al SEO ni requiere cambios de código.
- **Validaciones externas opcionales recomendadas para una etapa posterior (fuera del alcance de 8-B):**
  - Verificar la vista previa visual en **LinkedIn Post Inspector** y en un chat real (WhatsApp/X) para comprobar renderizado de tarjetas sociales.
  - Dar de alta `https://alexandra-portfolio-roan.vercel.app` en **Google Search Console** y enviar `https://alexandra-portfolio-roan.vercel.app/sitemap.xml`.

---

## 4. Confirmación de restricciones

- **Archivos del proyecto:** No se modificó ningún archivo versionado del portfolio (`git diff` vacío).
- **Commits y ramas:** No se crearon commits ni ramas, y no se modificó el repositorio GitHub.
- **Variables de entorno y Vercel:** No se alteraron variables de entorno ni se ejecutaron nuevos despliegues.
- **Otros proyectos y servicios:** No se conectaron servicios adicionales y **`PeritoIA/` y `Salita Feliz/` permanecen intactos**.
- **Alcance de este archivo:** `docs/informe-etapa-8b.md` fue creado exclusivamente en local (no rastreado ni commiteado).

---

## Dictamen final

**APTO**

El SEO definitivo en `https://alexandra-portfolio-roan.vercel.app` está completamente activo, coherente y validado en producción sobre el commit `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28`. Se detiene la ejecución al finalizar la Etapa 8-B.
