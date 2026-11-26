# Portfolio Profesional — Alexandra Gabriela Molina

Portfolio profesional de **Alexandra Gabriela Molina** (**Desarrolladora de Software** · **Técnico Superior en Desarrollo de Software**), construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS 4** para presentar su perfil técnico, stack utilizado en proyectos reales, formación académica, galerías de capturas reales y casos de estudio técnicos.

## Stack Tecnológico

- **Next.js `16.4.6`** (App Router · Server Components por defecto · generación estática SSG)
- **React `19.3.1`**
- **TypeScript `5.9.0`** (`strict: true`)
- **Tailwind CSS `4.3.5`** (`@tailwindcss/postcss`)
- **Lucide React `1.78.0`** (iconografía)
- **`next/font/google`** (`Inter` y `JetBrains Mono` auto-hospedadas en compilación)
- **`next/image`** (optimización automática en formatos `AVIF` y `WebP`)
- **ESLint `9.x`** (`eslint-config-next`)

## Estructura del Proyecto

```text
.
├── app/
│   ├── layout.tsx                   # Layout raíz, fuentes, metadatos globales y skip-link
│   ├── page.tsx                     # Página principal y metadatos específicos
│   ├── not-found.tsx                # Página 404 personalizada en español (noindex)
│   ├── globals.css                  # Tokens Dark Professional, accesibilidad y reduced-motion
│   ├── sitemap.ts                   # Generador nativo de /sitemap.xml
│   ├── robots.ts                    # Generador nativo de /robots.txt
│   ├── favicon.ico                  # Favicon 16×16 de respaldo
│   ├── icon.svg                     # Ícono vectorial AM
│   ├── apple-icon.tsx               # Ícono Apple Touch 180×180 generado en build
│   └── proyectos/
│       └── [slug]/
│           └── page.tsx             # Páginas SSG de casos de estudio (/proyectos/peritoia y /proyectos/salita-feliz)
├── components/
│   ├── case-study/                  # Header, TOC, Body, Gallery y FooterNav de casos de estudio
│   ├── layout/                      # Container, Navbar, MobileNav (Client) y Footer
│   ├── sections/                    # Hero, About, Technologies, Projects, Education y Contact
│   └── ui/                          # SectionHeading, StatusBadge, TechPill, ProjectCard, ProjectVisualPreview, ProjectGalleryController, ProjectGalleryModal y SocialChannelIcon
├── data/
│   ├── profile.ts                   # Identidad, navegación, perfil, formación y canales de contacto
│   ├── technologies.ts              # Categorías y tecnologías respaldadas por proyectos reales
│   ├── projects.ts                  # Fichas de proyectos y metadatos de capturas reales
│   └── case-studies.ts              # Contenido técnico de los casos de estudio
├── lib/
│   └── seo.ts                       # Configuración SEO centralizada y soporte para dominio futuro
├── public/
│   ├── images/
│   │   ├── og-image.png             # Imagen Open Graph 1200×630 para la portada
│   │   └── projects/                # Capturas reales de PeritoIA (4) y Salita Feliz (6)
│   ├── icons/                       # Reservado para recursos gráficos futuros
│   └── documents/                   # Reservado para documentos futuros
├── docs/                            # Documentación técnica y notas de configuración
├── .env.example                     # Plantilla sin credenciales para NEXT_PUBLIC_SITE_URL
├── next.config.ts                   # Formatos AVIF/WebP, poweredByHeader: false y encabezados HTTP de seguridad
├── postcss.config.mjs
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

## Rutas Principales

- `/` — Página principal (presentación profesional, enfoque técnico, tecnologías, proyectos destacados, formación y contacto).
- `/proyectos/peritoia` — Caso de estudio técnico de **PeritoIA** (*Plataforma Integral de Evaluación de Siniestros Vehiculares asistida por IA*).
- `/proyectos/salita-feliz` — Caso de estudio técnico de **Salita Feliz** (*Sistema Integral de Gestión de Vacunación*).
- `/sitemap.xml` — Sitemap XML nativo (en modo provisional hasta definir dominio público).
- `/robots.txt` — Directivas de rastreo nativas.
- Cualquier ruta inexistente — Página `404` personalizada (`app/not-found.tsx`).

## Requisitos Previos

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

## Ejecución Local

Ejecutar los siguientes comandos desde la raíz del repositorio:

```bash
npm install
npm run dev
```

Abrir en el navegador: `http://localhost:3000`

## Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo de Next.js |
| `npm run lint` | Ejecuta las comprobaciones de ESLint |
| `npm run typecheck` | Verifica los tipos con TypeScript (`tsc --noEmit`) |
| `npm run build` | Genera la compilación de producción |
| `npm run start` | Inicia la aplicación compilada en modo producción |

## Configuración SEO Provisional

El proyecto **aún no cuenta con un dominio público definitivo ni se encuentra publicado**. Toda la lógica de origen público está centralizada en `lib/seo.ts`:

- Mientras no se configure la variable de entorno pública `NEXT_PUBLIC_SITE_URL` (ver plantilla sin credenciales en [`.env.example`](.env.example)), el sitio omite `metadataBase`, `canonical`, URLs absolutas en imágenes sociales, entradas de `/sitemap.xml` y la línea `Sitemap:` en `/robots.txt`, evitando exponer `localhost` o dominios ficticios.
- Al confirmar un dominio definitivo con HTTPS, basta configurar `NEXT_PUBLIC_SITE_URL` en producción para activar automáticamente `metadataBase`, las URLs canónicas, `/sitemap.xml`, `/robots.txt` y las tarjetas sociales (incluyendo `public/images/og-image.png` para la portada). La referencia detallada de la configuración provisional está documentada en [`docs/seo-configuracion-provisional.md`](docs/seo-configuracion-provisional.md).
