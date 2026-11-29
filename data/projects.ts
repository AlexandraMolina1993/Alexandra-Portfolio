export type ProjectVisualVariant = "layered-pipeline" | "modular-grid";

export interface ProjectScreenshot {
  src: string;
  title: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectArchitectureItem {
  label: string;
  detail: string;
}

export interface ProjectData {
  slug: string;
  indexLabel: string;
  shortName: string;
  fullName: string;
  category: string;
  visualVariant: ProjectVisualVariant;
  description: string;
  stack: readonly string[];
  architectureSummary: string;
  architectureHighlights: readonly ProjectArchitectureItem[];
  /**
   * Estructura preparada para incorporar capturas reales en `public/images/`.
   * Mientras esté vacío, la tarjeta renderiza una vista esquemática de arquitectura.
   */
  screenshots: readonly ProjectScreenshot[];
  /**
   * Enlaces externos verificados. Mantener en null hasta disponer de URLs confirmadas.
   */
  repositoryUrl: string | null;
  demoUrl: string | null;
  demoAccessNote: string;
  repositoryPlaceholder: string;
  demoPlaceholder: string;
}

/**
 * Proyectos destacados del portfolio.
 * La ficha de cada proyecto está estructurada para admitir capturas reales,
 * descripción ampliada, stack, arquitectura, repositorio y demo cuando corresponda.
 */
export const FEATURED_PROJECTS: readonly ProjectData[] = [
  {
    slug: "peritoia",
    indexLabel: "01",
    shortName: "PeritoIA",
    fullName:
      "PeritoIA — Plataforma Integral de Evaluación de Siniestros Vehiculares asistida por IA.",
    category: "Arquitectura Full-Stack · IA Aplicada",
    visualVariant: "layered-pipeline",
    description:
      "Plataforma web orientada a la gestión y evaluación inicial de siniestros vehiculares asistida por inteligencia artificial. Organiza la operación en perfiles diferenciados para asegurado, analista y administrador, integrando el control de asegurados, vehículos, pólizas y catálogo de coberturas.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Supabase",
      "Google Gemini",
    ],
    architectureSummary:
      "Arquitectura desacoplada frontend/backend organizada en capas (Controller, Service y Repository) con vistas diferenciadas por rol y persistencia relacional.",
    architectureHighlights: [
      {
        label: "Perfiles de usuario por rol",
        detail:
          "Paneles y accesos específicos para asegurado, analista y administrador según sus responsabilidades dentro de la plataforma.",
      },
      {
        label: "Gestión de siniestros",
        detail:
          "Denuncia de siniestros asociada a pólizas, consulta de estados del expediente, seguimiento y asignación a analistas.",
      },
      {
        label: "Asegurados, vehículos, pólizas y coberturas",
        detail:
          "Administración centralizada de clientes, vehículos registrados, emisión de pólizas y catálogo de coberturas activas e inactivas.",
      },
      {
        label: "Evaluación inicial asistida por IA",
        detail:
          "Apoyo de inteligencia artificial en la evaluación inicial de siniestros vehiculares como soporte a la revisión del analista.",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/peritoia/dashboard-administrador.png",
        title: "Dashboard del administrador",
        alt: "Panel principal del rol administrador en PeritoIA con accesos rápidos a gestión de siniestros, asegurados, vehículos, pólizas y catálogo de coberturas",
        caption:
          "Panel del administrador para supervisar siniestros y gestionar asegurados, vehículos, pólizas y catálogo de coberturas (datos ficticios de demostración).",
        width: 1552,
        height: 827,
      },
      {
        src: "/images/projects/peritoia/dashboard-asegurado.png",
        title: "Dashboard del asegurado",
        alt: "Panel principal del rol asegurado en PeritoIA con accesos rápidos para denunciar siniestros, consultar siniestros, perfil personal, vehículos y pólizas",
        caption:
          "Panel del asegurado para iniciar denuncias de siniestros y consultar sus vehículos, pólizas y expedientes (datos ficticios de demostración).",
        width: 1535,
        height: 851,
      },
      {
        src: "/images/projects/peritoia/dashboard-analista.png",
        title: "Dashboard del analista",
        alt: "Panel principal del rol analista en PeritoIA con acceso a casos asignados y consulta del catálogo de coberturas activas",
        caption:
          "Panel del analista orientado a la revisión de casos asignados y consulta del catálogo de coberturas activas (datos ficticios de demostración).",
        width: 1547,
        height: 617,
      },
      {
        src: "/images/projects/peritoia/inicio-sesion.png",
        title: "Pantalla de inicio de sesión",
        alt: "Pantalla de inicio de sesión de PeritoIA con campos de correo electrónico, contraseña, recuperación de acceso y registro de cuenta",
        caption:
          "Acceso autenticado a la plataforma con enrutamiento según el perfil de usuario.",
        width: 697,
        height: 860,
      },
    ],
    repositoryUrl: "https://github.com/AlexandraMolina1993/PeritoIA",
    demoUrl: "https://perito-ia.vercel.app",
    demoAccessNote:
      "Demo de proyecto: los paneles operativos requieren autenticación y los datos visibles son ficticios de demostración.",
    repositoryPlaceholder: "Repositorio GitHub pendiente de vinculación",
    demoPlaceholder: "Demo no publicada",
  },
  {
    slug: "salita-feliz",
    indexLabel: "02",
    shortName: "Salita Feliz",
    fullName: "Salita Feliz — Sistema Integral de Gestión de Vacunación.",
    category: "Sistema de Gestión · Salud y Automatización",
    visualVariant: "modular-grid",
    description:
      "Aplicación web diseñada para centralizar la gestión operativa de un vacunatorio: administración de pacientes, enfermeros, vacunas y turnos, inventario trazable por ledger con descuento transaccional, carnet digital verificable por QR, reportes epidemiológicos en PDF y automatizaciones programadas con asistencia acotada de IA generativa.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Vercel Cron",
      "Google Gemini",
    ],
    architectureSummary:
      "Arquitectura web unificada en Next.js 16 y Supabase con ledger de stock respaldado por RPC transaccional en PostgreSQL, verificación pública de carnets por QR, exportación de cuatro reportes PDF y tres tareas programadas con Vercel Cron (reglas determinísticas, cálculos matemáticos y redacción asistida por IA).",
    architectureHighlights: [
      {
        label: "Gestión operativa y registro de dosis",
        detail:
          "Administración de pacientes, personal de enfermería, catálogo de vacunas, turnos y registro de vacunaciones desde un entorno centralizado.",
      },
      {
        label: "Inventario ledger y descuento transaccional",
        detail:
          "Control de existencias basado en movimientos y descuento atómico de dosis mediante función RPC en PostgreSQL al registrar cada aplicación.",
      },
      {
        label: "Carnet digital QR y reportes PDF",
        detail:
          "Emisión de carnet con verificación pública mediante código QR y generación de cuatro informes exportables en PDF con comparativas por cohorte.",
      },
      {
        label: "Automatizaciones programadas (Vercel Cron)",
        detail:
          "Tres procesos periódicos que separan reglas determinísticas (calendario preventivo), cálculos matemáticos (proyección de stock) y redacción asistida por IA en mensajes y alertas.",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/salita-feliz/panel-control.png",
        title: "Panel de control general",
        alt: "Panel de control general de Salita Feliz mostrando indicadores de pacientes registrados, personal de enfermería, turnos concluidos, ritmo de vacunación, cobertura estimada de stock y alertas programadas",
        caption:
          "Panel principal con indicadores generales de gestión, cálculo de cobertura de stock y resumen de alertas generadas de forma asistida.",
        width: 1892,
        height: 862,
      },
      {
        src: "/images/projects/salita-feliz/auditoria-monitoreo-ia.png",
        title: "Auditoría y monitoreo de automatizaciones",
        alt: "Módulo de auditoría y monitoreo en Salita Feliz con resumen de alertas despachadas, canales de envío y controles manuales para las automatizaciones programadas de recordatorios de turnos, previsión de stock y calendario preventivo",
        caption:
          "Monitoreo de alertas enviadas, trazabilidad de ejecuciones y disparo manual de las automatizaciones programadas con asistencia de IA generativa.",
        width: 1897,
        height: 851,
      },
      {
        src: "/images/projects/salita-feliz/gestion-pacientes.png",
        title: "Gestión de pacientes",
        alt: "Sección administrativa de gestión de pacientes en Salita Feliz con buscador, métricas por grupo etario y listado de fichas ficticias de demostración",
        caption:
          "Gestión administrativa de pacientes con búsqueda, clasificación por grupo etario y consulta de fichas (datos ficticios de demostración).",
        width: 1901,
        height: 858,
      },
      {
        src: "/images/projects/salita-feliz/reportes-epidemiologicos.png",
        title: "Reportes epidemiológicos",
        alt: "Pantalla de reportes epidemiológicos en Salita Feliz con gráfico comparativo de tasas de cobertura vacunal por cohorte etaria frente al promedio regional NOMIVAC y opción de exportación",
        caption:
          "Vigilancia epidemiológica con comparación de tasas de cobertura vacunal frente a promedios regionales y exportación de reportes.",
        width: 1900,
        height: 857,
      },
      {
        src: "/images/projects/salita-feliz/bienvenida.png",
        title: "Página de bienvenida",
        alt: "Página de bienvenida de Salita Feliz presentando el Sistema Integral de Gestión de Vacunación y el botón de acceso al inicio de sesión",
        caption:
          "Portada de bienvenida del Sistema Integral de Gestión de Vacunación.",
        width: 1596,
        height: 573,
      },
      {
        src: "/images/projects/salita-feliz/inicio-sesion.png",
        title: "Inicio de sesión",
        alt: "Pantalla de inicio de sesión de Salita Feliz con formulario de correo electrónico y contraseña para el acceso del usuario administrador",
        caption:
          "Pantalla de autenticación para ingresar al panel administrativo del sistema.",
        width: 608,
        height: 868,
      },
    ],
    repositoryUrl: "https://github.com/AlexandraMolina1993/Salita-Feliz",
    demoUrl: "https://salita-feliz.vercel.app/",
    demoAccessNote:
      "Demo de proyecto: el panel administrativo requiere autenticación (la verificación de carnets por QR es pública) y los datos visibles son ficticios de demostración.",
    repositoryPlaceholder: "Repositorio GitHub pendiente de vinculación",
    demoPlaceholder: "Demo no publicada",
  },
];
