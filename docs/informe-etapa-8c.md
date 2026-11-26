# Informe Final — Etapa 8-C (Auditoría Final de Presentación Profesional)

**Proyecto:** Portfolio profesional de Alexandra Gabriela Molina (`Alexandra-Portfolio/portfolio/`)  
**Dominio de producción auditado:** https://alexandra-portfolio-roan.vercel.app/  
**Repositorio GitHub:** https://github.com/AlexandraMolina1993/Alexandra-Portfolio  
**Commit de referencia verificado (`HEAD` local):** `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28`  
**Etapa previa aprobada:** Etapa 8-B (`10/10` verificaciones SEO aprobadas)  
**Fecha y hora de auditoría:** 26 de noviembre de 2026 (`21:46–21:49 UTC` / `18:46–18:49 ART`)  
**Alcance:** Auditoría integral de solo lectura (sin modificaciones al código fuente, sin commits, sin despliegues, sin instalación de dependencias ni acciones en cuentas personales).  
**Dictamen final:** **APTO CON OBSERVACIONES**

---

## 1. Resumen ejecutivo

Se ejecutó la auditoría integral de presentación profesional sobre el deployment en producción de **Alexandra-Portfolio** (`https://alexandra-portfolio-roan.vercel.app/`), evaluando cinco dimensiones: **Presentación Social (Tarea A)**, **Experiencia Móvil (Tarea B)**, **Contacto y Enlaces (Tarea C)**, **Presentación Laboral desde la perspectiva de un reclutador técnico (Tarea D)** y **Rendimiento (Tarea E)**.

El portfolio se encuentra **operativo, estable y apto para uso profesional**, sin errores críticos ni bloqueantes técnicos:
- **0** errores de consola JavaScript y **0** errores de red (`HTTP >= 400`) en todas las rutas y resoluciones probadas.
- **0** desbordamientos horizontales (`scrollWidth === innerWidth`) en las **9 combinaciones** móvil auditadas (`3` rutas × `3` viewports: `390×844`, `360×800`, `430×932`) con navegador real automatizado (**Microsoft Edge `158.0.4370.33` headless vía CDP**, sin depender de Google Chrome).
- **100%** de las etiquetas Open Graph y Twitter Cards presentes con URLs absolutas HTTPS e imágenes accesibles públicamente (`HTTP 200`).
- **100%** de los enlaces de contacto, demos y repositorios correctamente configurados (`mailto:` bien formado; enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`), con destinos accesibles (salvo LinkedIn, que aplica bloqueo anti-bot/authwall estándar sin sesión).
- **Optimización de activos verificada en producción:** negociación real de **`image/avif`** y **`image/webp`** mediante `/_next/image` (ahorro del **90% al 95,4%** frente a los PNG originales), **2 fuentes WOFF2 autoalojadas** (`Inter` y `JetBrains Mono`) y `CLS = 0` en laboratorio.
- **Presentación laboral honesta y técnicamente sólida**, destacándose especialmente la profundidad arquitectónica y transparencia de ambos casos de estudio (`PeritoIA` y `Salita Feliz`).

El dictamen es **APTO CON OBSERVACIONES** debido a:
1. **Observaciones de mejora no bloqueantes** detectadas en imágenes sociales/capturas (presencia del nombre de usuario demo `Emanuel Ricarte` en la portada de `PeritoIA` y dentro de `og-image.png`; relación `2,19:1` y peso `370 KB` en la imagen OG de `Salita Feliz`; ausencia de capturas del flujo de evaluación IA/PDF en `PeritoIA`), áreas táctiles móviles inferiores a `44 × 44 px` en controles secundarios y pequeñas oportunidades de información laboral (CV descargable, institución/año de formación, ubicación/disponibilidad y nota de acceso para demos con login).
2. **Pruebas externas que no pudieron completarse automáticamente** bajo las restricciones de solo lectura y sin inicio de sesión: renderizado visual real en **LinkedIn Post Inspector** (redirige a `/login`), vista previa real en **WhatsApp** (sin validador público), verificación autenticada del perfil de **LinkedIn** (`HTTP 999` / authwall) y consulta remota a **Google PageSpeed Insights API** (`HTTP 429` por cuota pública agotada; tampoco existe evidencia de datos de campo CrUX).

### Tabla resumen por tarea

| Tarea | Área auditada | Resultado | Hallazgos clave |
| :---: | :--- | :---: | :--- |
| **A** | Presentación social (OG / Twitter) | **Aprobado con observaciones** | Etiquetas completas e imágenes públicas `HTTP 200` en las 3 rutas. Observaciones de branding/recorte en imágenes OG de proyectos (`Emanuel Ricarte` en PeritoIA; `1892×862` / `370 KB` en Salita Feliz). Vista previa real en LinkedIn/WhatsApp **no verificada** (requiere login/envío manual). |
| **B** | Experiencia móvil (`390×844`, `360×800`, `430×932`) | **Aprobado con observaciones** | `0` scroll horizontal en 9/9 pruebas; menú móvil, TOC y lightbox accesibles y funcionales; `0` imágenes rotas y `0` errores de consola/red. Varios controles secundarios por debajo de `44×44 px` (entre `24` y `40 px`) y etiquetas auxiliares de `10–11 px`. |
| **C** | Contacto y enlaces | **Aprobado** | `mailto:` válido; GitHub, PeritoIA, Salita Feliz y ambos repositorios responden `HTTP 200`; 100% de enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`. LinkedIn devuelve `HTTP 999` / authwall (bloqueo esperado de plataforma, no enlace roto). |
| **D** | Presentación laboral (reclutador técnico) | **Aprobado con observaciones** | Perfil honesto, claro y con casos de estudio sobresalientes (especialmente arquitectura y evolución de seguridad). Oportunidades concretas: capturas del núcleo técnico de PeritoIA, aclarar usuario demo `Emanuel Ricarte`, CV en PDF, datos de institución/año y pequeñas asimetrías de stack. |
| **E** | Rendimiento | **Aprobado con observaciones** | `AVIF`/`WebP` activos vía `/_next/image`, `2` fuentes WOFF2 locales (`87,4 KB`), transferencia inicial `~296–310 KB`, laboratorio Edge: TTFB `41–43 ms`, FCP/LCP `236–376 ms`, CLS `0`. PSI API devolvió `HTTP 429`; **sin datos de campo (CrUX)** comprobables. |

---

## 2. Resultados detallados por tarea

### TAREA A — Presentación social (Open Graph y Twitter Cards)

#### A.1. Etiquetas verificadas en el HTML de producción

Se inspeccionó el HTML servido en producción (`HTTP 200`, `x-vercel-cache: HIT`) para las tres rutas indexables:

| Campo | `/` (Portada) | `/proyectos/peritoia` | `/proyectos/salita-feliz` |
| :--- | :--- | :--- | :--- |
| **`og:title` / `twitter:title`** | `Alexandra Gabriela Molina \| Desarrolladora de Software` (54 car.) | `PeritoIA — Caso de estudio técnico \| Alexandra Gabriela Molina` (62 car.) | `Salita Feliz — Caso de estudio técnico \| Alexandra Gabriela Molina` (66 car.) |
| **`og:description` / `twitter:description`** | `Portfolio profesional de Alexandra Gabriela Molina, Desarrolladora de Software y Técnico Superior en Desarrollo de Software. Proyectos full-stack, arquitectura de software e integración aplicada de inteligencia artificial.` (225 car.) | `Caso de estudio de PeritoIA: plataforma full-stack de evaluación inicial de siniestros vehiculares asistida por Google Gemini, motor determinístico de 6 reglas, arquitectura en capas y supervisión humana obligatoria.` (215 car.) | `Caso de estudio de Salita Feliz: sistema integral de gestión de vacunación con Next.js 16, React 19, TypeScript, Supabase, inventario ledger con RPC transaccional, carnet QR, reportes epidemiológicos PDF y evolución de seguridad.` (231 car.) |
| **`og:url` / `canonical`** | `https://alexandra-portfolio-roan.vercel.app` | `https://alexandra-portfolio-roan.vercel.app/proyectos/peritoia` | `https://alexandra-portfolio-roan.vercel.app/proyectos/salita-feliz` |
| **`og:type` / `og:locale` / `og:site_name`** | `website` · `es_AR` · `Alexandra Gabriela Molina` | `article` · `es_AR` · `Alexandra Gabriela Molina` | `article` · `es_AR` · `Alexandra Gabriela Molina` |
| **`twitter:card`** | `summary_large_image` | `summary_large_image` | `summary_large_image` |
| **`og:image` / `twitter:image`** | `https://alexandra-portfolio-roan.vercel.app/images/og-image.png` | `https://alexandra-portfolio-roan.vercel.app/images/projects/peritoia/dashboard-administrador.png` | `https://alexandra-portfolio-roan.vercel.app/images/projects/salita-feliz/panel-control.png` |
| **Dimensiones declaradas** | `1200 × 630` | `1552 × 827` | `1892 × 862` |
| **`og:image:alt` / `twitter:image:alt`** | Presente y descriptivo | Presente y descriptivo | Presente y descriptivo |

#### A.2. Verificación pública de imágenes sociales

| Imagen social | HTTP | `Content-Type` | Peso real | Dimensiones reales (cabecera PNG) | Relación de aspecto |
| :--- | :---: | :--- | :---: | :---: | :---: |
| `/images/og-image.png` | `200` | `image/png` | `225.652 B` (`220,36 KB`) | `1200 × 630 px` | `1,90:1` (óptima) |
| `/images/projects/peritoia/dashboard-administrador.png` | `200` | `image/png` | `85.944 B` (`83,93 KB`) | `1552 × 827 px` | `1,88:1` (muy cercana a `1,91:1`) |
| `/images/projects/salita-feliz/panel-control.png` | `200` | `image/png` | `378.873 B` (`369,99 KB`) | `1892 × 862 px` | `2,19:1` (más ancha que `1,91:1`) |

#### A.3. Consistencia de marca y observaciones sociales
- **Portada (`og-image.png`):** Composición visual coherente con el portfolio (fondo oscuro `#09090b`, monograma `AM`, nombre completo, titular profesional, descripción breve, chips de stack y miniaturas reales). *Observación:* dentro de la miniatura superior derecha de PeritoIA se alcanza a leer `¡Bienvenido, Emanuel Ricarte!`.
- **PeritoIA (`/proyectos/peritoia`):** Al reutilizar la captura cruda `dashboard-administrador.png` como imagen social, la vista previa muestra en tipografía principal **`¡Bienvenido, Emanuel Ricarte!`** sin contextualizar que es un usuario ficticio de demostración ni incluir identidad visual del portfolio.
- **Salita Feliz (`/proyectos/salita-feliz`):**
  - La captura `panel-control.png` muestra `¡Hola de nuevo, Alexandra!. Bienvenido a Salita Feliz` (coherente con la autora), pero su relación `2,19:1` provocará recortes laterales en tarjetas `1,91:1` (LinkedIn/X).
  - Su peso (`369,99 KB`) supera el umbral conservador de `300 KB` frecuentemente citado para máxima compatibilidad en vistas previas de WhatsApp.
- **Longitud de descripciones:** Las 3 descripciones (`215–231` caracteres) son claras y ricas en contexto, aunque plataformas compactas suelen truncar a partir de ~150–160 caracteres (el núcleo informativo sí aparece al comienzo).
- **`og:image:type`:** No está explícitamente declarado en las etiquetas `<meta>` (opcional en el estándar OG, aunque algunos parsers lo valoran; el `Content-Type: image/png` HTTP sí está correcto).

#### A.4. Validadores públicos y limitación expresa de vistas previas reales
- **LinkedIn Post Inspector (`https://www.linkedin.com/post-inspector/`):** Al acceder en navegador real sin autenticación, redirige a `https://www.linkedin.com/post-inspector/login`. Respetando la restricción de no iniciar sesión en cuentas personales, **no se pudo comprobar la vista previa real en LinkedIn**.
- **WhatsApp:** No existe un validador público oficial de WhatsApp que permita inspeccionar tarjetas sin enviar el enlace en una conversación real; por lo tanto, **no se pudo comprobar la vista previa real en WhatsApp**.
- **Validador público de terceros (`opengraph.xyz`):** Respondió `HTTP 429` con *Vercel Security Checkpoint* (protección anti-bot); no se eludió el control.
- **Aclaración expresa:** Lo verificado en esta tarea es la corrección del HTML en producción y la accesibilidad/dimensiones reales de las imágenes sociales, **no** el renderizado final dentro de las aplicaciones de LinkedIn o WhatsApp.

---

### TAREA B — Experiencia móvil

#### B.1. Entorno de verificación
- La extensión/conexión local a Google Chrome no tenía habilitado el puerto de depuración remota (`DevToolsActivePort` ausente).
- Conforme a la consigna (*"No depender de Google Chrome si el entorno no lo soporta"*), se ejecutó la auditoría en un navegador real instalado en el sistema: **Microsoft Edge (`Edg/158.0.4370.33`) en modo headless vía Chrome DevTools Protocol (CDP)**, con emulación móvil (`mobile: true`, `deviceScaleFactor: 2`), probando las **3 rutas** en las **3 resoluciones obligatorias** (`390×844`, `360×800`, `430×932`) e inspeccionando además capturas visuales renderizadas a `390×844`.

#### B.2. Matriz de resultados por ruta y resolución

| Ruta | Viewport | `scrollWidth` / `innerWidth` | Scroll horizontal | Desbordes DOM | Alto doc. (`px`) | Menú móvil (abrir + `Esc` + foco) | Lightbox (encaje + sig. + `Esc` + foco) | Imágenes rotas | Errores consola / red |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | `390×844` | `390 / 390` | No | `0` | `11.845` | OK (`6` ítems) | OK (`366×512 px`) | `0 / 12` | `0 / 0` |
| `/` | `360×800` | `360 / 360` | No | `0` | `12.189` | OK (`6` ítems) | OK (`336×496 px`) | `0 / 12` | `0 / 0` |
| `/` | `430×932` | `430 / 430` | No | `0` | `11.350` | OK (`6` ítems) | *(verificado en 390/360)* | `0 / 12` | `0 / 0` |
| `/proyectos/peritoia` | `390×844` | `390 / 390` | No | `0` | `24.112` | OK (`6` ítems) | OK (`366×512 px`) | `0 / 4` | `0 / 0` |
| `/proyectos/peritoia` | `360×800` | `360 / 360` | No | `0` | `25.342` | OK (`6` ítems) | OK (`336×496 px`) | `0 / 4` | `0 / 0` |
| `/proyectos/peritoia` | `430×932` | `430 / 430` | No | `0` | `22.447` | OK (`6` ítems) | *(verificado en 390/360)* | `0 / 4` | `0 / 0` |
| `/proyectos/salita-feliz` | `390×844` | `390 / 390` | No | `0` | `26.891` | OK (`6` ítems) | OK (`366×486 px`) | `0 / 6` | `0 / 0` |
| `/proyectos/salita-feliz` | `360×800` | `360 / 360` | No | `0` | `28.386` | OK (`6` ítems) | OK (`336×473 px`) | `0 / 6` | `0 / 0` |
| `/proyectos/salita-feliz` | `430×932` | `430 / 430` | No | `0` | `25.300` | OK (`6` ítems) | *(verificado en 390/360)* | `0 / 6` | `0 / 0` |

#### B.3. Análisis detallado por criterio móvil
- **Ausencia de scroll horizontal:** Cumplimiento perfecto (`9/9`), incluso con el menú móvil y el lightbox abiertos.
- **Navegación móvil (`Navbar`, `MobileNav` y `CaseStudyToc`):**
  - El header sticky (`65 px` de alto) mantiene el nombre `Alexandra Gabriela Molina` y el botón hamburguesa alineados sin colisión incluso en `360 px` (ocultando el subtítulo `sm:inline` por debajo de `640 px`).
  - `MobileNav` gestiona correctamente `aria-expanded`, `aria-controls`, cierre con clic fuera, cierre con `Escape` y retorno de foco al disparador.
  - En los casos de estudio, el acordeón `CaseStudyToc` móvil (`button[aria-controls="case-study-mobile-toc"]`, `348×40 px`) abre y cierra correctamente (`11` enlaces en PeritoIA, `12` en Salita Feliz). *Observación:* en móvil no es `sticky`, por lo que al avanzar por páginas de `24.000–28.000 px` de altura no queda un acceso rápido al índice ni un botón flotante para subir.
- **Menús, botones y áreas táctiles (observación de usabilidad móvil):**
  - Los botones principales del Hero (`Explorar proyectos`, `Contactar`) tienen buen tamaño táctil (`>= 44 px` de alto).
  - Sin embargo, varios controles secundarios e interactivos tienen alturas inferiores al estándar recomendado de **`44 × 44 px`** para pantallas táctiles (aunque sí cumplen el mínimo WCAG 2.5.8 AA de `24 × 24 px`):
    - Botón menú hamburguesa: `40 × 40 px`.
    - Enlaces del menú móvil desplegado: `40 px` de alto (`320–390 px` de ancho).
    - Botón cerrar del lightbox (`X`): `36 × 36 px`; botones `Anterior` / `Siguiente` del lightbox en móvil: `92×30 px` y `100×30 px`.
    - Botones en tarjetas `ProjectCard`: `Ver caso de estudio` (`32 px`), `Ver demo` / `Ver código` / `Galería` (`34 px`).
    - Botón `Volver a proyectos` en cabecera de caso de estudio (`30 px`), enlaces del TOC móvil (`32 px`), `Abrir visor completo` (`34 px`).
    - Enlaces del Footer: navegación secundaria (`24 px` de alto) y chips de LinkedIn/GitHub/email (`30 px` de alto).
- **Galerías y lightbox (`ProjectGalleryModal`):**
  - Implementación sobresaliente: utiliza portal a `document.body`, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`/`aria-describedby`, aísla el fondo con `inert` y `aria-hidden="true"` (`3` nodos de fondo aislados y restaurados a `0` al cerrar), enfoca el botón de cierre al abrir, soporta `Tab` atrapado, `ArrowLeft`/`ArrowRight` y `Escape`, y restaura el foco al disparador original.
  - En móvil muestra barra dedicada `Anterior` / `1 / N` / `Siguiente` y tira deslizable horizontalmente de miniaturas dentro del modal sin desbordar el viewport.
- **Legibilidad y tipografía:**
  - Base tipográfica sólida: cuerpo en `16 px` (`Inter`), `<h1>` en `36 px` (`/`) y `30 px` (casos de estudio), interlineado cómodo (`1.65`) y alto contraste de texto principal (`#f4f4f5` sobre `#09090b` / `#111114`).
  - *Observación:* Existen textos auxiliares, eyebrows, badges y títulos de miniaturas en `10 px` y `11 px` (`34` nodos en `/`, `67` en `/proyectos/peritoia`, `74` en `/proyectos/salita-feliz`), por debajo del mínimo práctico de `12 px` recomendado para lectura móvil cómoda.
- **Imágenes y espaciado:**
  - Todas las imágenes cargaron completas sin distorsión (`object-contain`), con espaciado armónico y márgenes consistentes (verificado visualmente en capturas reales `390×844`). En `ProjectVisualPreview`, títulos largos como `Dashboard del administrador` se truncan limpiamente con elipsis (`truncate`) sin romper la grilla.
- **Footer:**
  - Ordenado y sin desbordamientos en `390`, `360` y `430 px` (`502–518 px` de alto), exponiendo identidad, navegación, botón `Volver al inicio` y los 3 canales de contacto.
- **Enlaces y accesibilidad por teclado:**
  - Skip-link implementado en `app/layout.tsx` (`Saltar al contenido principal` con `sr-only focus:not-sr-only`).
  - Indicador global `:focus-visible` configurado (`2px solid #b9d2ee`, `outline-offset: 3px`) y soporte para `prefers-reduced-motion: reduce`.
  - Todos los enlaces externos tienen `rel="noopener noreferrer"` y texto accesible para lectores de pantalla. *(Nota de prueba: el foco visual del skip-link vía `:focus` no se reflejó en la medición programática porque una ventana headless sin foco de sistema operativo no activa `:focus`; su presencia y clases `focus:not-sr-only` fueron confirmadas en código fuente).*

---

### TAREA C — Contacto y enlaces

Se verificaron todos los enlaces publicados en el código y en el HTML en producción (`data/profile.ts`, `data/projects.ts`, `data/case-studies.ts`):

| Enlace publicado | URL / `href` en producción | Presencia en sitio | Estado HTTP / Verificación | Comportamiento `target`/`rel` | Diagnóstico |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Email** | `mailto:molinaalexandra927@gmail.com` | `ContactSection`, `Footer` | Esquema `mailto:` válido; dirección exacta coincidente. No se envió correo. | Sin `target="_blank"` (correcto para `mailto:`) | **Válido** |
| **LinkedIn** | `https://www.linkedin.com/in/alexandramolina1993/` | `HeroSection`, `ContactSection`, `Footer` | `GET` manual: `301` → sin `/` final; `GET` automatizado: `HTTP 999`; navegador real sin sesión: redirige a `/authwall` (`sessionRedirect` apunta al slug correcto `alexandramolina1993`). | `target="_blank"` + `rel="noopener noreferrer"` + aviso `sr-only` | **Bloqueo anti-bot / authwall de LinkedIn** (no error del sitio; acceso autenticado no probado por restricción) |
| **GitHub (perfil)** | `https://github.com/AlexandraMolina1993` | `HeroSection`, `ContactSection`, `Footer` | `HTTP 200` (`54 ms`), título: `AlexandraMolina1993 (Alexandra Gabriela Molina) · GitHub`; API pública `HTTP 200` (`16` repos públicos). | `target="_blank"` + `rel="noopener noreferrer"` + aviso `sr-only` | **Accesible y verificado** |
| **Demo PeritoIA** | `https://perito-ia.vercel.app` | `ProjectCard`, `CaseStudyHeader`, `CaseStudyFooterNav` | `HTTP 200` (`210 ms`), `<title>PeritoIA</title>`. | `target="_blank"` + `rel="noopener noreferrer"` + aviso `sr-only` | **Accesible y verificado** |
| **Demo Salita Feliz** | `https://salita-feliz.vercel.app/` | `ProjectCard`, `CaseStudyHeader`, `CaseStudyFooterNav` | `HTTP 200` (`85 ms`), `45.039 B`, `<h1>Salita Feliz</h1>`. *(Observación externa: el HTML SSR de esa app no expone `<title>` estático).* | `target="_blank"` + `rel="noopener noreferrer"` + aviso `sr-only` | **Accesible y verificado** |
| **Repo PeritoIA** | `https://github.com/AlexandraMolina1993/PeritoIA` | `ProjectCard`, `CaseStudyHeader`, `CaseStudyFooterNav` | `HTTP 200` (`53 ms`), repositorio público, `homepage: https://perito-ia.vercel.app`, rama `main`. *(Externo: campo `description` en GitHub está vacío).* | `target="_blank"` + `rel="noopener noreferrer"` + aviso `sr-only` | **Accesible y verificado** |
| **Repo Salita Feliz** | `https://github.com/AlexandraMolina1993/Salita-Feliz` | `ProjectCard`, `CaseStudyHeader`, `CaseStudyFooterNav` | `HTTP 200` (`68 ms`), repositorio público, `description: "Sistema Integral de Gestión de Vacunación."`. *(Externo: campo `homepage` en GitHub está vacío).* | `target="_blank"` + `rel="noopener noreferrer"` + aviso `sr-only` | **Accesible y verificado** |
| **Repo Portfolio** *(referencia)* | `https://github.com/AlexandraMolina1993/Alexandra-Portfolio` | No enlazado en el sitio | `HTTP 200` (`76 ms`), público, `homepage: https://alexandra-portfolio-roan.vercel.app`. | N/A | **Accesible** |

**Observación menor de consistencia de URLs:** `PeritoIA` está configurado sin barra final (`https://perito-ia.vercel.app`) mientras `Salita Feliz` la incluye (`https://salita-feliz.vercel.app/`); en LinkedIn la barra final provoca un `301` automático de normalización. Ninguno afecta la navegación del usuario.

---

### TAREA D — Presentación laboral (perspectiva de reclutador técnico)

Evaluación realizada exclusivamente sobre el contenido real publicado, sin inventar experiencia, clientes, métricas ni responsabilidades:

1. **Claridad del título profesional (Muy bueno):**
   - El Hero comunica de inmediato nombre (`Alexandra Gabriela Molina`), rol (`Desarrolladora de Software`) y titulación (`Técnico Superior en Desarrollo de Software`), junto a una propuesta de valor sobria y 4 áreas técnicas claras.
   - *Observación:* Se repite textualmente el binomio `Desarrolladora de Software` / `Técnico Superior en Desarrollo de Software` en múltiples bloques; no se indica ubicación/huso horario (ej. Argentina / modalidad remota) ni tipo de rol buscado, datos que suelen acelerar el filtrado de reclutadores.
2. **Presentación personal (Muy bueno):**
   - Comunica criterio de ingeniería, foco en lógica de negocio, separación por capas e IA responsable bajo supervisión humana. El tono es maduro, creíble y libre de humo o promesas infladas.
   - *Observación:* No cuenta todavía con un enlace de descarga de **CV en PDF** (la carpeta `public/documents/` existe vacía con `.gitkeep`), elemento muy habitual en procesos de selección técnicos.
3. **Formación académica (Bueno con dato faltante opcional):**
   - Destaca correctamente el título obtenido y los 4 ejes técnicos cursados.
   - *Observación:* No menciona la **institución educativa** ni el **año/período de cursado o egreso**, información que los reclutadores suelen contrastar con LinkedIn y el CV.
4. **Calidad de los casos de estudio (Sobresaliente):**
   - Ambos casos (`/proyectos/peritoia` y `/proyectos/salita-feliz`) tienen una estructura editorial y técnica muy superior al promedio de portfolios junior: problema, objetivos, límites explícitos, flujo paso a paso, mapa arquitectónico en 4 capas, justificación de cada tecnología, decisiones técnicas con motivo, desafíos/aprendizajes y resultados verificables sin métricas inventadas.
   - **Diferenciador clave:** La sección ***"Auditoría y evolución de seguridad"*** en `Salita Feliz` proyecta madurez profesional poco frecuente en perfiles iniciales, demostrando capacidad de autocrítica arquitectónica y responsabilidad técnica (sin exponer vulnerabilidades ni atribuirse mejoras aún no desplegadas).
5. **Descripción de responsabilidades y decisiones técnicas (Muy bueno):**
   - El texto en primera persona (`Construí`, `Adopté`, `Elegí`, `Implementé`) y la etiqueta explícita de contexto (`Proyecto académico individual`, `Práctica Profesionalizante`) dejan claro qué hizo Alexandra y por qué tomó cada decisión (separar inferencia probabilística de motor determinístico de 6 reglas, ledger + RPC transaccional, verificación QR pública).
6. **Stack tecnológico y consistencia de información (Bueno con asimetrías menores):**
   - Muy bien el enfoque de `TechnologiesSection` sin barras de porcentaje ficticias.
   - *Asimetrías menores detectadas:*
     - En Home (`Tecnologías`) aparecen `Vitest`, `Supertest`, `Zod`, `React Router` y `React Hook Form`, pero esas herramientas no se mencionan explícitamente dentro del stack o narrativa de los casos de estudio; un reclutador puede preguntarse en qué proyecto se aplicó testing con `Vitest`/`Supertest` o validación con `Zod`.
     - En `ProjectCard` (Home), el stack de `Salita Feliz` lista `6` tecnologías y omite `PostgreSQL` y `Vercel Cron`, que sí son centrales en el caso de estudio; tampoco figura `Vercel` / `Vercel Cron` en la sección general `Tecnologías`.
     - En `Formación` se menciona *"pruebas automatizadas"*, pero los casos de estudio no comentan brevemente qué tipo de pruebas existen (si corresponden a los repositorios).
7. **Evidencias visuales (Bueno con mejoras de alto impacto):**
   - Las capturas son reales, limpias y el visor lightbox permite inspeccionarlas con comodidad.
   - *Oportunidades de alto impacto detectadas en la inspección visual:*
     - **Faltan capturas del núcleo técnico de PeritoIA:** Las 4 imágenes actuales solo muestran dashboards de accesos rápidos y el login. No hay ninguna captura del **expediente de siniestro**, del **análisis asistido con Google Gemini**, de la **propuesta del motor de 6 reglas** ni de un **informe PDF** (precisamente lo más valioso del caso de estudio).
     - **Nombre de usuario demo en PeritoIA (`Emanuel Ricarte`):** En `dashboard-administrador.png` (captura principal de PeritoIA y parte de `og-image.png`) figura en grande `¡Bienvenido, Emanuel Ricarte!`, mientras las otras capturas muestran `Alexandra Tejeda` y `Gabriela Molina`. Sin aclaración visible de usuario ficticio en la leyenda (como sí existe en `gestion-pacientes.png` de Salita Feliz), un reclutador puede confundirse momentáneamente sobre la autoría.
     - **Contraste terminológico en captura de Salita Feliz:** La pantalla `auditoria-monitoreo-ia.png` muestra el título interno `"Auditoría & Monitoreo de Agentes IA"`, mientras el texto del portfolio aclara correctamente que son automatizaciones programadas y no agentes autónomos. La aclaración del portfolio es honesta y correcta; solo conviene tener presente esa diferencia visual.
     - **Gráfico en `0%` en `reportes-epidemiologicos.png`:** Las tres cohortes muestran `0%` para Salita Feliz frente al promedio regional, dejando sin barra verde la serie local.
     - **Barrera de login en las demos:** Al abrir `perito-ia.vercel.app` o `salita-feliz.vercel.app`, el reclutador se encuentra con pantallas de autenticación; sin una indicación contextual en el portfolio sobre el acceso a la demo (sin exponer credenciales privadas), es probable que abandone la prueba interactiva tras ver el login.
8. **Contacto profesional y facilidad para encontrar GitHub y LinkedIn (Excelente):**
   - LinkedIn y GitHub están visibles en el **Hero** (sin fricción), en **`#contacto`** y en el **Footer** de las 3 rutas. El correo directo está en `#contacto` y en el Footer.
   - *Oportunidad menor:* Agregar enlace opcional al repositorio público del propio portfolio (`Alexandra-Portfolio`) en el Footer o en la sección de proyectos para reclutadores que quieran inspeccionar también el código de Next.js 16 del portfolio.

---

### TAREA E — Rendimiento

#### E.1. Peso de imágenes: archivos fuente vs. entrega optimizada (`AVIF`/`WebP`)

- **Archivos fuente en `public/images/` (11 PNG):** peso acumulado `2.251.520 B` (`~2,15 MB`). Los 3 archivos fuente más pesados son `salita-feliz/auditoria-monitoreo-ia.png` (`495,50 KB`), `salita-feliz/panel-control.png` (`369,99 KB`) y `salita-feliz/gestion-pacientes.png` (`275,72 KB`).
- **Verificación de negociación de formatos en producción (`/_next/image`):**
  Prueba directa sobre `salita-feliz/panel-control.png` (`369,99 KB` PNG original, solicitado con `w=828&q=90`):
  - `Accept: image/avif,image/webp,*/*` → `HTTP 200`, **`image/avif`**, **`17,01 KB`** (**`-95,4%`** respecto al PNG fuente).
  - `Accept: image/webp,*/*` → `HTTP 200`, **`image/webp`**, **`27,74 KB`** (**`-92,5%`**).
  - `Accept: image/png,*/*` → `HTTP 200`, **`image/png`**, **`40,20 KB`** (**`-89,1%`** por redimensionado).
- **Transferencia real de imágenes en navegador móvil (`390×844`, tras scroll completo):**
  - `/`: `13` imágenes optimizadas `image/avif`, **`89,8 KB`** totales (`3,1–14,5 KB` cada una) + `icon.svg` (`0,65 KB`).
  - `/proyectos/peritoia`: `8` imágenes `image/avif`, **`66,0 KB`** totales (`1,8–17,1 KB` cada una).
  - `/proyectos/salita-feliz`: capturas principales (`w=828&q=90`) entre `11,6 KB` y `20,0 KB` en `image/avif`; miniaturas (`w=256&q=75`) entre `2,1 KB` y `4,8 KB`.
- **Excepción conocida:** Las imágenes referenciadas por Open Graph (`/images/og-image.png`, `dashboard-administrador.png`, `panel-control.png`) se sirven como PNG estáticos directos (correcto para compatibilidad con crawlers sociales).

#### E.2. Fuentes y recursos
- **Fuentes:** Solo **2 archivos WOFF2** autoalojados vía `next/font/google` bajo `/_next/static/immutable/media/`:
  - `Inter` (variable `100–900`): `47,55 KB`.
  - `JetBrains Mono` (variable `100–800`): `39,80 KB`.
  - Total fuentes: **`87,35 KB`**, con `font-display: swap`, fallbacks con ajuste de métricas y **0 peticiones a dominios externos de fuentes**.
- **Errores de recursos:** **`0`** solicitudes fallidas (`>= 400`) y **`0`** errores de consola en las 3 rutas.

#### E.3. Carga de páginas y Core Web Vitals (Métricas de LABORATORIO vs. CAMPO)

**Mediciones de LABORATORIO aisladas** (Edge Headless `158.0.4370.33`, viewport móvil `390×844`, caché limpia, carga inicial sin scroll, conectividad de red sin throttling simulado):

| Ruta | TTFB (lab) | FCP (lab) | LCP inicial (lab) | Elemento LCP | CLS (lab) | DCL / Load (lab) | Recursos iniciales | Transferencia inicial (codificada) | HTML sin comprimir / comprimido |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| `/` | `43 ms` | `376 ms` | `376 ms` | `<p>` del Hero | `0` | `277 ms` / `405 ms` | `16` | `296,5 KB` | `214,0 KB` / `23,5 KB` |
| `/proyectos/peritoia` | `42 ms` | `292 ms` | `292 ms` | `<p>` de cabecera | `0` | `180 ms` / `317 ms` | `17` | `307,6 KB` | `277,2 KB` / `31,7 KB` |
| `/proyectos/salita-feliz` | `41 ms` | `236 ms` | `236 ms` | `<p>` de cabecera | `0` | `124 ms` / `270 ms` | `17` | `310,1 KB` | `301,9 KB` / `34,1 KB` |

Desglose típico de transferencia inicial (carga fría en móvil, sin scroll):
- **Scripts (JS):** `~155,7–158,8 KB` (`8–9` chunks).
- **Fuentes (WOFF2):** `~89,5 KB` (`2` archivos).
- **Documento HTML (comprimido):** `~23,5–34,1 KB`.
- **Fetch RSC prefetch:** `~17,8–18,0 KB` (`3` requests).
- **Stylesheet (CSS):** `~9,0 KB` (`1` archivo).
- **Imágenes iniciales:** `0 KB` en la carga inicial above-the-fold porque las imágenes se encuentran debajo del pliegue y cargan de forma diferida (`loading="lazy"`), protegiendo el tiempo de carga inicial.

**Observación técnica menor sobre LCP:** `HeroSection` y `CaseStudyHeader` aplican la animación CSS `animate-fade-up` (`opacity: 0` → `1` en `0,55 s`) al contenedor que aloja el `<h1>` y el elemento LCP. En redes móviles lentas (ej. 4G simulado en Lighthouse), iniciar el contenido above-the-fold en `opacity: 0` puede retrasar levemente el FCP/LCP percibido.

#### E.4. Diferenciación explícita: Laboratorio vs. Datos de campo (CrUX)
- **Métricas obtenidas:** Todas las cifras de la tabla anterior son **métricas reales de laboratorio** medidas en navegador headless real sobre producción, sin estrangulamiento artificial de CPU/red (por lo que representan un escenario de conectividad rápida, no un puntaje Lighthouse Mobile Slow 4G).
- **PageSpeed Insights / Lighthouse remoto:** Se consultó la API pública `pagespeedonline.googleapis.com/v5/runPagespeed` para las 3 rutas, pero respondió **`HTTP 429` (`Quota exceeded for quota metric 'Queries' and limit 'Queries per day'`)**.
- **Datos de usuarios reales (CrUX / Field Data):** **NO existen datos de campo disponibles ni verificables.** El sitio fue publicado en producción el mismo día de la auditoría (`26/11/2026`), sin tráfico histórico acumulado de 28 días en el Chrome User Experience Report (CrUX), y la API pública de PSI estuvo limitada por cuota. No se afirma existencia de métricas de usuarios reales ni se reporta INP de campo.

---

## 3. Problemas encontrados

| # | Severidad | Área | Problema / Observación concreta | Evidencia |
| :---: | :---: | :--- | :--- | :--- |
| 1 | **Media** | Social / Laboral | La imagen principal de `PeritoIA` (`dashboard-administrador.png`, usada también como `og:image` de `/proyectos/peritoia` y dentro de `og-image.png`) muestra en grande `¡Bienvenido, Emanuel Ricarte!` sin aclaración visible de usuario ficticio, lo que puede generar confusión momentánea sobre autoría. | Inspección visual de `public/images/og-image.png` y `public/images/projects/peritoia/dashboard-administrador.png`. |
| 2 | **Media** | Laboral | La galería de `PeritoIA` solo muestra pantallas de dashboards iniciales y login (`4` capturas), sin evidencia visual del flujo técnico diferencial (detalle de expediente, análisis multimodal con Gemini, propuesta del motor de 6 reglas o PDF). | Inspección visual de `public/images/projects/peritoia/*` y `data/projects.ts`. |
| 3 | **Media** | Social | La imagen OG de `/proyectos/salita-feliz` (`panel-control.png`) tiene relación `2,19:1` (`1892×862 px`, propensa a recorte lateral en tarjetas `1,91:1`) y pesa `369,99 KB` (por encima del umbral conservador de `300 KB` para WhatsApp). | Verificación HTTP y cabecera PNG en producción (`audit_results.json`). |
| 4 | **Media** | Móvil / UX | Múltiples controles interactivos en móvil miden menos de `44 × 44 px` (menú hamburguesa `40×40`, cerrar lightbox `36×36`, Anterior/Siguiente lightbox `30 px` de alto, botones de `ProjectCard` `32–34 px`, enlaces de `Footer` `24–30 px`, enlaces TOC móvil `32 px`). | Medición DOM en Edge Headless `390×844`, `360×800` y `430×932`. |
| 5 | **Media** | Laboral | Falta información práctica muy demandada por reclutadores: CV descargable en PDF (`public/documents/` vacío), institución educativa y año de egreso en `Formación`, ubicación/modalidad laboral (si la usuaria desea publicarlo) y nota orientativa ante pantallas de login en las demos. | Revisión de `data/profile.ts`, `EducationSection.tsx`, `ContactSection.tsx` y comportamiento de demos. |
| 6 | **Baja** | Laboral | Pequeñas asimetrías en el inventario de stack: `Vitest`, `Supertest`, `Zod`, `React Router` y `React Hook Form` figuran en Home sin referenciarse en los casos de estudio; `PostgreSQL` y `Vercel Cron` aparecen en el caso de estudio de Salita Feliz pero no en su `ProjectCard` (ni `Vercel Cron` en Home). | Comparación entre `data/technologies.ts`, `data/projects.ts` y `data/case-studies.ts`. |
| 7 | **Baja** | Móvil / Legibilidad | Presencia de textos auxiliares/etiquetas de `10 px` y `11 px` (`34` nodos en `/`, `67` en PeritoIA, `74` en Salita Feliz) y ausencia de navegación rápida sticky o botón "volver arriba" en casos de estudio muy largos en móvil (`24.000–28.000 px`). | Auditoría tipográfica y de alturas en Edge Headless móvil. |
| 8 | **Baja** | Rendimiento | El contenedor above-the-fold con el elemento LCP usa `animate-fade-up` (`opacity: 0` inicial durante `0,55 s`), lo que puede penalizar ligeramente el FCP/LCP en conexiones móviles lentas. | Revisión de `app/globals.css`, `HeroSection.tsx` y `CaseStudyHeader.tsx`. |
| 9 | **Baja** | Social / Externo | Las descripciones OG (`215–231` car.) pueden truncarse en tarjetas compactas; `PeritoIA` repo no tiene `description` en GitHub y `Salita-Feliz` repo no tiene `homepage` en GitHub (ambos externos al código del portfolio). | Respuestas de GitHub API pública y extracción de `<meta>` en producción. |

---

## 4. Mejoras recomendadas y prioridad

*(Nota: ninguna mejora ha sido implementada; se listan ordenadas por impacto para decisión posterior de la usuaria).*

### Prioridad Alta
1. **Mejorar la evidencia visual y consistencia de autoría en `PeritoIA`:**
   - Reemplazar o complementar la captura principal `dashboard-administrador.png` (y la miniatura dentro de `og-image.png`) usando un nombre de usuario de demostración neutro (o el de la autora) para evitar confusión con `Emanuel Ricarte`, e indicar explícitamente en la leyenda que son datos de demostración.
   - Sumar a la galería de `PeritoIA` 2–3 capturas del corazón técnico del sistema (expediente con evidencias, resultado del análisis multimodal de Gemini, propuesta del motor determinístico de 6 reglas y/o vista del PDF generado).
2. **Validación manual de vistas previas sociales reales:**
   - Probar manualmente las 3 URLs en **LinkedIn Post Inspector** (con sesión propia) y en un chat privado de **WhatsApp** para confirmar el renderizado real de título, descripción y recorte de imagen.

### Prioridad Media
3. **Crear imágenes Open Graph dedicadas (`1200 × 630 px`, `< 250 KB`) para ambos casos de estudio:**
   - Diseñar portadas OG específicas para `/proyectos/peritoia` y `/proyectos/salita-feliz` siguiendo el mismo lenguaje visual que `og-image.png`, evitando recortes de `panel-control.png` (`2,19:1`), reduciendo su peso por debajo de `300 KB` y reforzando marca personal + nombre del proyecto.
4. **Ampliar áreas táctiles móviles a `>= 44 px` en controles clave:**
   - Subir el botón hamburguesa (`h-11 w-11`), el botón de cierre y controles `Anterior`/`Siguiente` del lightbox, los enlaces de acción en `ProjectCard`, los enlaces del TOC móvil y los chips/enlaces del Footer a al menos `44 px` de altura efectiva o espaciado equivalente.
5. **Enriquecer datos prácticos para reclutadores (según preferencia de privacidad de la usuaria):**
   - Incorporar **CV descargable en PDF** (aprovechando `public/documents/`) con acceso en Hero y Contacto.
   - Añadir **institución educativa y año/período** en `Formación académica` (si se desea publicar).
   - Aclarar brevemente en los casos de estudio/tarjetas qué verá el reclutador al abrir las demos en vivo (pantalla de acceso autenticado) o incorporar un breve recorrido visual/video sin exponer credenciales privadas.
6. **Alinear consistencia de stack entre Home y Casos de estudio:**
   - Reflejar dónde se usaron `Vitest`, `Supertest`, `Zod`, `React Router` y `React Hook Form` (o ajustar el listado si corresponden solo a uno de los repositorios), e incluir `PostgreSQL` en la tarjeta de `Salita Feliz` en Home.

### Prioridad Baja
7. **Ajustes de ergonomía móvil en lectura extensa:**
   - Elevar textos informativos de `10–11 px` a `12 px` (`text-xs`) en móvil y evaluar un botón discreto "Volver arriba" o barra TOC sticky compacta en casos de estudio.
8. **Micro-optimización de carga percibida:**
   - Evitar `opacity: 0` inicial en el bloque LCP (`HeroSection` y `CaseStudyHeader`) animando solo `transform` o dejando el titular visible desde el primer frame.
9. **Higiene en perfiles/repositorios externos (fuera del código del portfolio):**
   - Completar la descripción del repo `PeritoIA` y la URL `homepage` (`https://salita-feliz.vercel.app/`) en la configuración del repo `Salita-Feliz` en GitHub.
   - Opcionalmente enlazar el repositorio público `Alexandra-Portfolio` en el Footer.
   - Ejecutar una corrida manual de **PageSpeed Insights** desde navegador web (o Lighthouse local) y registrar el sitio en **Google Search Console**.

---

## 5. Pruebas que no pudieron realizarse (y causa exacta)

1. **Vista previa real en LinkedIn Post Inspector:** El inspector (`https://www.linkedin.com/post-inspector/`) exige inicio de sesión (`/post-inspector/login`). No se ejecutó por restricción absoluta de no iniciar sesión en cuentas personales.
2. **Vista previa real en WhatsApp:** No existe herramienta pública oficial de WhatsApp para renderizar previews sin compartir el enlace en un chat real. No se ejecutó por restricción de no publicar/compartir contenido ni usar cuentas personales.
3. **Verificación autenticada del perfil público de LinkedIn (`https://www.linkedin.com/in/alexandramolina1993/`):** LinkedIn responde `HTTP 999` a clientes automatizados y redirige a `/authwall` en navegador sin sesión. Se confirmó que la redirección preserva exactamente el identificador `alexandramolina1993`, pero no se inspeccionó el contenido interno del perfil.
4. **Validador de terceros `opengraph.xyz`:** Bloqueado por `HTTP 429` (*Vercel Security Checkpoint*); no se intentó evadir el control anti-bot.
5. **Auditoría remota en Google PageSpeed Insights API v5 y consulta de CrUX:** El endpoint público devolvió `HTTP 429` (cuota diaria pública excedida). Adicionalmente, por ser un despliegue del día `26/11/2026`, no existe base estadística de usuarios reales (CrUX / 28 días) ni medición de campo de **INP**.
6. **Automatización mediante Google Chrome por perfil de usuario:** El entorno local no tenía activo `DevToolsActivePort` en Google Chrome; la prueba móvil real se realizó exitosamente con **Microsoft Edge headless (`158.0.4370.33`)**, sin depender de Chrome.
7. **Verificación visual del `:focus` del skip-link en navegador con foco de SO:** En ventana headless sin foco del sistema operativo no se activa la pseudoclase `:focus`; la existencia del enlace y sus clases `sr-only focus:not-sr-only` fueron verificadas directamente en `app/layout.tsx` y `app/globals.css`.

---

## 6. Confirmación de restricciones

- **Modo solo lectura respetado:** No se modificó ningún archivo fuente, de datos, estilos ni configuración del portfolio (`git -C portfolio diff` vacío).
- **Sin commits ni despliegues:** No se crearon commits ni ramas, no se alteraron variables de entorno ni la configuración de Vercel.
- **Sin dependencias ni servicios:** No se instaló ningún paquete (`package.json` y `package-lock.json` intactos) ni se contrataron servicios externos.
- **Sin acciones externas:** No se enviaron correos, no se iniciaron sesiones personales y no se publicó contenido en redes sociales.
- **Otros proyectos intactos:** `PeritoIA/` y `Salita Feliz/` no fueron modificados.
- **Único archivo generado en el proyecto:** `portfolio/docs/informe-etapa-8c.md` (creado localmente, sin commitear).

---

## 7. Dictamen final

**APTO CON OBSERVACIONES**

El portfolio `https://alexandra-portfolio-roan.vercel.app/` (commit `1a29fa68b2b8fca5bfcb597ae9b68b00c9793f28`) está técnicamente sólido, bien estructurado, libre de errores bloqueantes y listo para presentarse profesionalmente. Antes de considerarlo cerrado al 100%, se recomienda a la usuaria realizar las dos comprobaciones manuales externas pendientes (**LinkedIn Post Inspector** y **WhatsApp**) y evaluar si desea autorizar una iteración breve para atender las mejoras de prioridad alta y media (especialmente las capturas/OG de `PeritoIA` y `Salita Feliz`, las áreas táctiles móviles y la incorporación de CV/datos académicos).

Se detiene la ejecución al finalizar la auditoría sin implementar modificaciones.
