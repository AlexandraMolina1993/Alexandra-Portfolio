export interface NavItem {
  label: string;
  href: string;
}

export interface CvDocument {
  label: string;
  href: string;
  fileName: string;
}

export const CV_DOCUMENT: CvDocument = {
  label: "Descargar CV",
  href: "/documents/Alexandra-Gabriela-Molina-CV.pdf",
  fileName: "Alexandra-Gabriela-Molina-CV.pdf",
};

export interface ContactChannel {
  id: "linkedin" | "github" | "email";
  label: string;
  description: string;
  /**
   * URL confirmada o dirección de correo real (sin prefijo mailto:).
   * Mantener en null mientras no exista un dato verificado.
   */
  value: string | null;
  /**
   * Enlace final listo para el atributo href (https://... o mailto:...).
   * Cuando es null, la interfaz muestra el placeholder sin generar enlaces ficticios.
   */
  href: string | null;
  placeholder: string;
}

export interface FocusPillar {
  id: string;
  title: string;
  description: string;
}

export interface EducationHighlight {
  area: string;
  detail: string;
}

export const SITE_IDENTITY = {
  initials: "AM",
  fullName: "Alexandra Gabriela Molina",
  presentation: "DESARROLLO DE SOFTWARE",
  professionalTitle: "FULL STACK DEVELOPER",
  academicDegree: "Técnico Superior en Desarrollo de Software",
  profilePhoto: {
    src: "/images/foto_perfil.png",
    width: 1254,
    height: 1254,
    alt: "Fotografía profesional de Alexandra Gabriela Molina — Desarrollo de Software, Full Stack Developer",
  },
  metadataTitle:
    "Alexandra Gabriela Molina | Desarrollo de Software · Full Stack Developer",
  metadataDescription:
    "Portfolio profesional de Alexandra Gabriela Molina. Desarrollo de Software · Full Stack Developer. Proyectos full-stack, arquitectura de software e integración aplicada de inteligencia artificial.",
  shortBio:
    "Desarrollo aplicaciones web full-stack con foco en arquitectura de software, análisis de problemas complejos e integración práctica de inteligencia artificial bajo supervisión humana.",
  heroTagline:
    "Diseño y construcción de sistemas web estructurados, claros y orientados a resolver necesidades reales.",
  focusAreas: [
    "Desarrollo Frontend y Backend",
    "Arquitectura de Software en capas",
    "Bases de datos relacionales (PostgreSQL)",
    "Integración práctica de IA aplicada",
  ],
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Tecnologías", href: "/#tecnologias" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Formación", href: "/#formacion" },
  { label: "Contacto", href: "/#contacto" },
];

export const ABOUT_CONTENT = {
  eyebrow: "Sobre mí",
  title: "Enfoque técnico orientado a la claridad estructural",
  paragraphs: [
    "Soy Full Stack Developer con formación en desarrollo de software, enfocada en comprender cada problema desde su lógica de negocio antes de traducirlo en código. Construyo aplicaciones mantenibles, comprensibles y bien organizadas tanto en el frontend como en el backend.",
    "En mis proyectos aplico separación por capas, tipado estricto, modelado relacional y validación de datos, integrando herramientas de inteligencia artificial de manera responsable como apoyo al criterio humano y a reglas determinísticas.",
  ],
  pillars: [
    {
      id: "analysis",
      title: "Análisis y resolución de problemas",
      description:
        "Descomposición de requerimientos funcionales en flujos claros, estados definidos y reglas verificables.",
    },
    {
      id: "fullstack",
      title: "Desarrollo Frontend y Backend",
      description:
        "Interfaces responsivas y accesibles conectadas a servicios REST, validación de esquemas y persistencia relacional.",
    },
    {
      id: "architecture",
      title: "Arquitectura de Software",
      description:
        "Organización modular en capas, responsabilidades delimitadas y contratos de datos consistentes.",
    },
    {
      id: "applied-ai",
      title: "Inteligencia Artificial aplicada",
      description:
        "Integración de modelos multimodales en casos de uso concretos, priorizando trazabilidad y supervisión humana.",
    },
  ] satisfies readonly FocusPillar[],
} as const;

export const EDUCATION_CONTENT = {
  eyebrow: "Formación académica",
  sectionTitle: "Formación técnica superior y base académica",
  title: SITE_IDENTITY.academicDegree,
  institution: "Instituto Superior Villa del Rosario",
  summary:
    "Cursado completo de la carrera orientada al ciclo integral de desarrollo de aplicaciones: relevamiento y análisis de requerimientos, diseño de arquitecturas web, programación frontend y backend, modelado de bases de datos e implementación de proyectos reales.",
  statusNote: "Cursado completo",
  highlights: [
    {
      area: "Análisis y diseño de sistemas",
      detail:
        "Modelado de procesos, definición de entidades, control de estados y documentación técnica.",
    },
    {
      area: "Desarrollo web full-stack",
      detail:
        "Construcción de aplicaciones con React, Next.js, TypeScript, Node.js y Express.",
    },
    {
      area: "Bases de datos relacionales",
      detail:
        "Diseño de esquemas en PostgreSQL, consultas estructuradas e integración con Supabase.",
    },
    {
      area: "Calidad e integración tecnológica",
      detail:
        "Validación de entradas, pruebas automatizadas, accesibilidad web e incorporación de APIs de IA.",
    },
  ] satisfies readonly EducationHighlight[],
} as const;

/**
 * Canales de contacto y perfiles profesionales centralizados.
 * Se mantiene privado al módulo; los componentes consumen `CONFIRMED_CONTACT_CHANNELS`
 * y `CONFIRMED_SOCIAL_LINKS`.
 */
const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "Perfil profesional y novedades sobre proyectos de desarrollo.",
    value: "https://www.linkedin.com/in/alexandramolina1993/",
    href: "https://www.linkedin.com/in/alexandramolina1993/",
    placeholder: "URL de LinkedIn pendiente de confirmación",
  },
  {
    id: "github",
    label: "GitHub",
    description: "Repositorios, arquitectura de código y documentación técnica.",
    value: "https://github.com/AlexandraMolina1993",
    href: "https://github.com/AlexandraMolina1993",
    placeholder: "URL de GitHub pendiente de confirmación",
  },
  {
    id: "email",
    label: "Correo electrónico",
    description: "Contacto directo para consultas profesionales o técnicas.",
    value: "molinaalexandra927@gmail.com",
    href: "mailto:molinaalexandra927@gmail.com",
    placeholder: "Correo electrónico pendiente de confirmación",
  },
];

export const CONFIRMED_CONTACT_CHANNELS = CONTACT_CHANNELS.filter(
  (channel): channel is ContactChannel & { href: string; value: string } =>
    channel.href !== null && channel.value !== null
);

export const CONFIRMED_SOCIAL_LINKS = CONFIRMED_CONTACT_CHANNELS.filter(
  (channel) => channel.id === "github" || channel.id === "linkedin"
);
