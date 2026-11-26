# Informe Final — Etapa 8-D1 (Optimización Móvil del Portfolio)

**Proyecto:** Portfolio profesional de Alexandra Gabriela Molina (`Alexandra-Portfolio/portfolio/`)  
**Etapa previa de referencia:** Etapa 8-C (`docs/informe-etapa-8c.md`, dictamen *APTO CON OBSERVACIONES*)  
**Fecha de ejecución:** 26 de noviembre de 2026  
**Alcance autorizado:** Exclusivamente optimización de experiencia móvil dentro de `Alexandra-Portfolio/portfolio/` (sin commits, push, despliegues, cambios en Vercel, variables de entorno ni modificaciones fuera de `portfolio/`).  
**Dictamen final:** **APTO**

---

## 1. Problemas detectados

A partir de la auditoría de la Etapa 8-C y la inspección directa de los componentes de `portfolio/`, se identificaron los siguientes puntos de mejora en dispositivos móviles:

1. **Controles táctiles por debajo del objetivo preferente de `44 × 44 CSS px`:**
   - Menú hamburguesa (`MobileNav`): `40 × 40 px` (`h-10 w-10`) y enlaces del menú desplegado de `40 px` de alto.
   - Enlace del logotipo en `Navbar`: `~40 px` de alto.
   - Botón de cierre del lightbox (`ProjectGalleryModal`): `36 × 36 px` (`h-9 w-9`); botones móviles `Anterior` / `Siguiente`: `~30 px` de alto; controles laterales de escritorio/tablet: `40 × 40 px`.
   - Acciones en tarjetas `ProjectCard`: `Ver caso de estudio` (`32 px`), `Ver demo` / `Ver código` / `Galería (N)` (`34 px`).
   - Enlaces secundarios en `HeroSection`: chips `LinkedIn` / `GitHub` (`~34 px`) y accesos rápidos a proyectos destacados (`~38 px`).
   - Controles en estudios de caso: `Volver a proyectos` (`30 px` en `CaseStudyHeader`), disparador del índice móvil (`40 px`) y sus enlaces (`32 px` en `CaseStudyToc`), `Abrir visor completo` (`34 px` en `CaseStudyGallery`) y botones `Ver demo` / `Ver repositorio` en `CaseStudyFooterNav` (`~38 px`).
   - Enlaces del `Footer`: navegación secundaria (`24 px`), botón `Volver al inicio` (`~30 px`) y chips de canales de contacto (`30 px`).

2. **Legibilidad reducida en textos auxiliares (`10–11 px`):**
   - Presencia de numerosos textos informativos en `10 px` y `11 px` (`34` nodos en `/`, `67` en `/proyectos/peritoia` y `74` en `/proyectos/salita-feliz` según Etapa 8-C): metadatos de proyecto, badges (`StatusBadge`), contextos de `TechPill`, encabezados auxiliares, etiquetas técnicas en `CaseStudyBody`, contadores de capturas, títulos de miniaturas en `ProjectVisualPreview` y `ProjectGalleryModal`, y metadatos del `Footer`.
   - En la vista previa de `Salita Feliz` (`6` capturas), la grilla móvil `grid-cols-3` dejaba miniaturas estrechas en `360 px` con títulos muy recortados.

3. **Navegación en estudios de caso extensos en móvil (`22.500–28.500 px` de alto):**
   - Aunque existía un acordeón `CaseStudyToc` al inicio de `/proyectos/peritoia` y `/proyectos/salita-feliz`, al desplazarse por el contenido no permanecía ningún acceso rápido al índice ni a «Volver arriba».
   - El acordeón móvil de `CaseStudyToc` no contemplaba cierre con tecla `Escape` (con retorno de foco al disparador) ni cierre al hacer clic fuera.

4. **Hallazgo adicional detectado durante las pruebas en `360 × 800`:**
   - Al elevar el contexto de `TechPill` a `12 px`, la píldora `Supabase · Database, Auth & Storage` en `TechnologiesSection` (al usar `inline-flex` sin `flex-wrap` dentro de un `<article>` sin `min-w-0`) ampliaba el ancho efectivo de `/` a `378 px` en un viewport de `360 px`. Se corrigió preventivamente antes de cerrar la validación.

---

## 2. Archivos modificados

Todos los cambios se limitaron estrictamente a `Alexandra-Portfolio/portfolio/` (`20` archivos de código fuente + este informe local; sin nuevas dependencias ni alteración de metadatos SEO, imágenes sociales ni contenido profesional):

### Layout y navegación global
- `components/layout/Navbar.tsx`
- `components/layout/MobileNav.tsx`
- `components/layout/Footer.tsx`
- `app/page.tsx`
- `app/proyectos/[slug]/page.tsx`

### Componentes de interfaz y galería
- `components/ui/StatusBadge.tsx`
- `components/ui/TechPill.tsx`
- `components/ui/ProjectCard.tsx`
- `components/ui/ProjectGalleryController.tsx`
- `components/ui/ProjectVisualPreview.tsx`
- `components/ui/ProjectGalleryModal.tsx`

### Secciones de la página principal
- `components/sections/HeroSection.tsx`
- `components/sections/AboutSection.tsx`
- `components/sections/TechnologiesSection.tsx`
- `components/sections/EducationSection.tsx`

### Estudios de caso
- `components/case-study/CaseStudyHeader.tsx`
- `components/case-study/CaseStudyBody.tsx`
- `components/case-study/CaseStudyGallery.tsx`
- `components/case-study/CaseStudyFooterNav.tsx`
- `components/case-study/CaseStudyToc.tsx`

### Documentación interna local
- `docs/informe-etapa-8d1.md` *(nuevo archivo local, sin commitear)*

---

## 3. Mejoras implementadas

### 3.1. Controles táctiles (`>= 44 × 44 CSS px`)
- **`MobileNav` y `Navbar`:** Se amplió el botón hamburguesa a `h-11 w-11` (`44 × 44 px`) manteniendo el ícono en `16 × 16 px` (`h-4 w-4`), y se estableció `min-h-11` en los `6` enlaces del menú móvil y en el enlace del logotipo de cabecera.
- **Galería (`ProjectGalleryModal` y `CaseStudyGallery`):** Se amplió el botón de cierre (`X`) a `44 × 44 px` (`h-11 w-11`), los botones móviles `Anterior` y `Siguiente` a `min-h-11` (`96 × 44 px` y `104 × 44 px`), las flechas laterales de pantallas mayores a `44 × 44 px` y el botón `Abrir visor completo` a `min-h-11`. También se ajustó `max-h-[50dvh]` en el visor móvil para evitar recortes verticales en `360 × 800`.
- **Tarjetas y secciones (`ProjectCard`, `ProjectGalleryController`, `HeroSection`, `CaseStudyHeader`, `CaseStudyFooterNav`):** Todos los enlaces y botones de acción (`Ver caso de estudio`, `Ver demo`, `Ver código`, `Galería (N)`, CTAs principales, chips sociales del Hero, accesos rápidos a proyectos, `Volver a proyectos`, `Abrir demo operativa`, `Ver repositorio`, `Ver galería`) alcanzaron al menos `44 px` de alto efectivo mediante `min-h-11` y padding equilibrado, sin agrandar innecesariamente los íconos.
- **`Footer`:** Enlaces de navegación secundaria (`min-h-11 px-2.5 py-2`), botón `Volver al inicio` (`min-h-11 px-3.5 py-2.5`) y chips de `LinkedIn`, `GitHub` y correo electrónico (`min-h-11 px-3.5 py-2.5` con `max-w-full` y `break-all` seguro en el correo) sin superposiciones ni desbordes.

### 3.2. Legibilidad tipográfica y equilibrio en móvil
- Se elevaron a `text-xs` (`12 px` mínimo) todos los textos auxiliares legibles que estaban en `10 px` u `11 px`: badges (`StatusBadge`), contextos de `TechPill`, encabezados de subsección, metadatos técnicos, etiquetas de capas y mecanismos en `CaseStudyBody`, contadores de capturas, títulos de miniaturas, subtítulo de `Navbar` (`sm:inline`) y textos auxiliares del `Footer`.
- Se conservó deliberadamente el monograma decorativo `AM` del `Footer` (`aria-hidden="true"`, `h-6 w-6 text-[10px]`) por no ser contenido textual de lectura y mantener el balance visual.
- Se elevó `architectureSummary` en `ProjectCard` a `text-sm` (`14 px`) en móvil y los enlaces de navegación secundaria del `Footer` a `text-sm md:text-xs`.
- En `ProjectVisualPreview`, las galerías de `6` capturas (`Salita Feliz`) pasaron de `grid-cols-3` a `grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`, mejorando la legibilidad de los títulos y el tamaño táctil de las miniaturas en `360–430 px`.
- Se agregó `max-w-full flex-wrap` en `TechPill`, `max-w-full` en `StatusBadge` y `min-w-0` en las tarjetas dentro de CSS Grid (`ProjectCard` y `TechnologiesSection`) para impedir expansiones horizontales en pantallas angostas (`360 px`).

### 3.3. Navegación en estudios de caso extensos (`CaseStudyToc`)
- **Índice colapsable superior mejorado (`lg:hidden`):** Disparador y enlaces de `44 px` de altura mínima (`min-h-11`), indicador de progreso (`01/11`, `01/12`), cierre por `Escape` (con retorno de foco al disparador) y cierre por clic externo.
- **Acceso discreto inferior derecho (`lg:hidden`, no invasivo):**
  - Aparece únicamente cuando el usuario supera el índice superior (`rect.bottom < 64`, evaluado con listener `scroll`/`resize` pasivo limitado por `requestAnimationFrame`) y se oculta automáticamente al regresar a la parte superior.
  - Combina un botón compacto `Índice` (`131 × 44 px`) con indicador de sección activa y un botón `Volver arriba` (`44 × 44 px`, `aria-label="Volver arriba"`), respetando `env(safe-area-inset-bottom)` y ubicado en `z-30` (debajo de `MobileNav` `z-40`, `Navbar` `z-50` y `ProjectGalleryModal` `z-50`).
  - Al abrir `Índice` se despliega un panel acotado (`w-[min(20rem,calc(100vw-2rem))]`, `max-h-[58dvh] overflow-y-auto`) con botón de cierre `44 × 44 px`, soporte `Escape` con retorno de foco y cierre automático al seleccionar una sección.
  - Nunca coexisten dos índices abiertos ni se duplica el índice en escritorio (el sidebar sticky `lg:block` se mantiene sin duplicación).
  - Al pulsar `Volver arriba`, respeta `prefers-reduced-motion: reduce`, oculta inmediatamente el control flotante, restablece el estado del índice y mueve el foco a `<main id="contenido-principal" tabIndex={-1}>` (con `focus:outline-none`) para no perder el foco de teclado al ocultarse el botón.

---

## 4. Justificación de las decisiones

1. **Ampliación mediante padding y `min-h-11` en lugar de escalar íconos:** Cumple el estándar táctil de `44 × 44 CSS px` preservando la estética minimalista, el peso visual de los íconos (`14–16 px`) y la jerarquía tipográfica original.
2. **Barra flotante compacta solo tras superar el índice superior (y no una segunda barra sticky de ancho completo):** Evita apilar una barra fija debajo del `Navbar` de `64 px` (que consumiría ~`110–120 px` permanentes en móvil), mantiene libre toda el área de lectura y ofrece acceso en un toque tanto al índice como a «Volver arriba» a lo largo de páginas de `22.500–28.500 px`.
3. **Listener pasivo con `requestAnimationFrame` en vez de depender únicamente de `IntersectionObserver` para mostrar/ocultar la barra flotante:** Durante las pruebas reales se comprobó que saltar desde el medio de la página hasta `scrollY = 0` dejaba el índice superior debajo del viewport (`CaseStudyHeader` supera los `800 px`), por lo que `IntersectionObserver` no emitía transición `false → false`. Evaluar `getBoundingClientRect().bottom < 64` en `scroll`/`resize` resuelve el caso de forma determinista y sin costo perceptible.
4. **Criterio selectivo en tipografía (`12 px` mínimo legible):** Se llevaron a `text-xs` (`12 px`) todos los textos que aportan información al usuario (metadatos, categorías, pasos, capas, mecanismos, contadores, miniaturas y footer), manteniendo sin cambios el monograma decorativo `AM` (`aria-hidden="true"`).
5. **Reutilización de renderizado de lista del índice en `CaseStudyToc` y cero dependencias nuevas:** Mantiene la arquitectura actual de Next.js 16 / React 19 / TypeScript estricto / Tailwind CSS v4 sin incrementar el bundle ni duplicar código.

---

## 5. Resultados de las pruebas

### 5.1. Entorno de verificación
- Servidor local de producción (`next start`) sobre el build final validado.
- Navegador real automatizado: **Microsoft Edge `158.0.4370.33` headless vía Chrome DevTools Protocol (CDP)** con emulación móvil (`mobile: true`, `deviceScaleFactor: 2`), verificando las `3` rutas obligatorias en las `3` resoluciones obligatorias (`9` combinaciones en total) más inspección visual de capturas renderizadas en `360 × 800` y `390 × 844`.

### 5.2. Matriz de resultados (`9 / 9` combinaciones aprobadas)

| Ruta | Resolución | `scrollWidth / innerWidth` | Desbordes DOM | Alto doc. (`px`) | Textos legibles `< 12 px` | Controles `< 44 px` | Menú móvil (`44×44`, `6` ítems, `Esc`+foco) | Galería (`44×44`, `Ant/Sig 44 px`, `Esc`+foco) | Índice superior + flotante + Volver arriba | `:focus-visible` (`Tab` CDP) | Errores consola / red |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | `360 × 800` | `360 / 360` (sin scroll X) | `0` | `12.766` | `0` | `0 / 41` | OK (`min 44 px`) | OK (`336×504`, `0` txt `<12px`) | N/A | OK (`2px solid`) | `0 / 0` |
| `/` | `390 × 844` | `390 / 390` (sin scroll X) | `0` | `12.238` | `0` | `0 / 41` | OK (`min 44 px`) | OK (`366×520`, `0` txt `<12px`) | N/A | OK (`2px solid`) | `0 / 0` |
| `/` | `430 × 932` | `430 / 430` (sin scroll X) | `0` | `11.742` | `0` | `0 / 41` | OK (`min 44 px`) | OK (`406×521`, `0` txt `<12px`) | N/A | OK (`2px solid`) | `0 / 0` |
| `/proyectos/peritoia` | `360 × 800` | `360 / 360` (sin scroll X) | `0` | `25.537` | `0` | `0 / 26` | OK (`min 44 px`) | OK (`336×504`, `0` txt `<12px`) | OK (`11` ítems `44 px`, `#arquitectura` → `top 96 px`, top `0`, oculta al subir) | OK (`2px solid`) | `0 / 0` |
| `/proyectos/peritoia` | `390 × 844` | `390 / 390` (sin scroll X) | `0` | `24.283` | `0` | `0 / 26` | OK (`min 44 px`) | OK (`366×520`, `0` txt `<12px`) | OK (`11` ítems `44 px`, `#arquitectura` → `top 96 px`, top `0`, oculta al subir) | OK (`2px solid`) | `0 / 0` |
| `/proyectos/peritoia` | `430 × 932` | `430 / 430` (sin scroll X) | `0` | `22.543` | `0` | `0 / 26` | OK (`min 44 px`) | OK (`406×521`, `0` txt `<12px`) | OK (`11` ítems `44 px`, `#arquitectura` → `top 96 px`, top `0`, oculta al subir) | OK (`2px solid`) | `0 / 0` |
| `/proyectos/salita-feliz` | `360 × 800` | `360 / 360` (sin scroll X) | `0` | `28.553` | `0` | `0 / 28` | OK (`min 44 px`) | OK (`336×488`, `0` txt `<12px`) | OK (`12` ítems `44 px`, `#arquitectura` → `top 96 px`, top `0`, oculta al subir) | OK (`2px solid`) | `0 / 0` |
| `/proyectos/salita-feliz` | `390 × 844` | `390 / 390` (sin scroll X) | `0` | `27.034` | `0` | `0 / 28` | OK (`min 44 px`) | OK (`366×494`, `0` txt `<12px`) | OK (`12` ítems `44 px`, `#arquitectura` → `top 96 px`, top `0`, oculta al subir) | OK (`2px solid`) | `0 / 0` |
| `/proyectos/salita-feliz` | `430 × 932` | `430 / 430` (sin scroll X) | `0` | `25.377` | `0` | `0 / 28` | OK (`min 44 px`) | OK (`406×512`, `0` txt `<12px`) | OK (`12` ítems `44 px`, `#arquitectura` → `top 96 px`, top `0`, oculta al subir) | OK (`2px solid`) | `0 / 0` |

### 5.3. Mediciones clave antes vs. después
- **Botón menú hamburguesa:** `40 × 40 px` → **`44 × 44 px`**.
- **Enlaces del menú móvil:** `40 px` de alto → **`44 px`**.
- **Botón cierre de galería (`X`):** `36 × 36 px` → **`44 × 44 px`**.
- **Botones móviles `Anterior` / `Siguiente` en galería:** `~30 px` de alto → **`96 × 44 px` / `104 × 44 px`**.
- **Acciones de `ProjectCard` (`Ver caso de estudio`, `Ver demo`, `Ver código`, `Galería`):** `32–34 px` → **`44 px`**.
- **Enlaces del `Footer` (navegación, `Volver al inicio`, chips de contacto):** `24–30 px` → **`44 px`**.
- **Enlaces del índice móvil de casos de estudio:** `32 px` → **`44 px`** (tanto en el acordeón superior como en el panel flotante).
- **Textos legibles `< 12 px`:** `34` (`/`) / `67` (`PeritoIA`) / `74` (`Salita Feliz`) → **`0` / `0` / `0`**.

---

## 6. Resultado del build y controles de calidad

Ejecutados dentro de `Alexandra-Portfolio/portfolio/`:

1. **`npm run typecheck` (`tsc --noEmit`):** **APROBADO** (`exit code 0`, `0` errores de TypeScript estricto).
2. **`npm run lint` (`eslint`):** **APROBADO** (`exit code 0`, `0` errores y `0` advertencias).
3. **`npm run build` (`next build`, Next.js `16.4.6` Turbopack):** **APROBADO** (`exit code 0`):
   - Compilación completada en `2.6s`, verificación TypeScript en `5.5s` y generación estática de `10/10` páginas en `4.2s`.
   - Rutas generadas correctamente: `/`, `/_not-found`, `/apple-icon`, `/icon.svg`, `/proyectos/peritoia` (SSG), `/proyectos/salita-feliz` (SSG), `/robots.txt`, `/sitemap.xml`.
   - *(Advertencia informativa de entorno, ajena al código: Next.js indicó que ignoró un `package-lock.json` ubicado fuera del repositorio en `C:\Users\alexa`).*

---

## 7. Problemas pendientes o limitaciones

1. **Pruebas en dispositivos físicos reales (iOS Safari / Android Chrome):** Las pruebas responsivas se ejecutaron en **Microsoft Edge `158.0.4370.33` headless con emulación móvil vía CDP** sobre el servidor local de producción, no sobre teléfonos físicos. Aspectos propios del sistema operativo móvil (como la barra dinámica de iOS Safari o la ergonomía táctil física) deberán confirmarse manualmente si se desea una verificación adicional en teléfono real.
2. **Lectores de pantalla físicos (NVDA / VoiceOver / TalkBack):** Se verificaron atributos ARIA (`aria-expanded`, `aria-controls`, `aria-current`, `aria-label`, `role="dialog"`, `inert`/`aria-hidden`), navegación por `Tab`/`Escape`, retorno de foco y `:focus-visible`, pero no se ejecutó una prueba auditiva con un lector de pantalla real.
3. **Despliegue pendiente de autorización:** Conforme a las restricciones de esta etapa, los cambios permanecen únicamente en el árbol de trabajo local de `Alexandra-Portfolio/portfolio/` (sin commit, sin push y sin despliegue en Vercel). La URL pública de producción todavía sirve el commit anterior hasta que se autorice su publicación.
4. **Alcance reservado para etapas posteriores:** No se modificaron imágenes sociales, metadatos SEO, textos profesionales, capturas ni datos laborales/académicos (correspondientes a otras etapas).

---

## 8. Dictamen final

**APTO**

La Etapa 8-D1 cumple integralmente los tres objetivos de optimización móvil (controles táctiles `>= 44 px`, legibilidad mínima `>= 12 px` en textos auxiliares y navegación discreta y accesible para estudios de caso extensos), pasa sin errores `typecheck`, `lint` y `npm run build`, y aprueba las `9/9` combinaciones de ruta y viewport probadas sin desbordes horizontales ni errores de consola/red. El código queda listo para revisión local antes de autorizar la siguiente etapa o su publicación.
