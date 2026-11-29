export type TechCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "tools";

export interface TechItem {
  name: string;
  context?: string;
}

export interface TechCategory {
  id: TechCategoryId;
  title: string;
  description: string;
  items: readonly TechItem[];
}

/**
 * Tecnologías respaldadas directamente por los proyectos reales del portfolio
 * (PeritoIA, Salita Feliz y este sitio). No se asignan niveles de dominio ficticios.
 */
export const TECHNOLOGY_CATEGORIES: readonly TechCategory[] = [
  {
    id: "languages",
    title: "Lenguajes de programación",
    description: "Base tipada para desarrollo web, consultas relacionales y maquetación.",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Construcción de interfaces modulares, formularios validados y diseño responsivo.",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "React Router" },
      { name: "React Hook Form" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Servicios REST en capas, validación de esquemas e integración con IA generativa.",
    items: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "APIs REST" },
      { name: "Zod" },
      { name: "Google Gemini API" },
    ],
  },
  {
    id: "databases",
    title: "Bases de datos",
    description: "Persistencia relacional, autenticación y almacenamiento de archivos.",
    items: [
      { name: "PostgreSQL" },
      { name: "Supabase", context: "Auth, Storage & Realtime" },
    ],
  },
  {
    id: "tools",
    title: "Herramientas y metodologías",
    description: "Control de versiones, automatización programada, verificación técnica y prácticas de diseño de software.",
    items: [
      { name: "Git" },
      { name: "Vercel Cron", context: "Tareas programadas" },
      { name: "Vitest" },
      { name: "Supertest" },
      { name: "ESLint" },
      { name: "Arquitectura en capas" },
      { name: "Diseño responsivo y accesibilidad" },
    ],
  },
];
