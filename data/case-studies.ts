import { FEATURED_PROJECTS, type ProjectScreenshot } from "@/data/projects";

export type CaseStudySlug = "peritoia" | "salita-feliz";

export interface CaseStudyTocItem {
  id: string;
  label: string;
  shortLabel: string;
}

export interface CaseStudyChallengeCard {
  title: string;
  detail: string;
}

export interface CaseStudyWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface CaseStudyProcessingStage {
  step: string;
  role: string;
  title: string;
  detail: string;
}

export interface CaseStudyFeatureGroup {
  title: string;
  badge?: string;
  summary: string;
  items: readonly string[];
}

export interface CaseStudySpecialBlock {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly {
    title: string;
    tag?: string;
    detail: string;
  }[];
  footnote?: string;
}

export interface CaseStudyArchitectureLayer {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  items: readonly string[];
  tone: "accent" | "neutral";
}

export interface CaseStudyArchitectureConnection {
  from: string;
  to: string;
  mechanism: string;
  detail: string;
}

export interface CaseStudyStackItem {
  name: string;
  category: string;
  role: string;
  rationale: string;
}

export interface CaseStudyDecision {
  title: string;
  decision: string;
  rationale: string;
}

export interface CaseStudySecurityEvolution {
  eyebrow: string;
  title: string;
  intro: string;
  pillars: readonly {
    title: string;
    detail: string;
  }[];
  takeaway: string;
  scopeNote: string;
}

export interface CaseStudyLearningItem {
  challenge: string;
  solution: string;
  learning: string;
}

export interface CaseStudyData {
  slug: CaseStudySlug;
  nextSlug: CaseStudySlug;
  indexLabel: string;
  shortName: string;
  fullName: string;
  category: string;
  accentTone: "accent" | "neutral";
  briefDescription: string;
  developmentContext: string;
  contextShortLabel: string;
  demoStatus: string;
  demoUrl: string;
  demoAccessNote: string;
  repositoryUrl: string;
  galleryNote?: string;
  seo: {
    title: string;
    description: string;
  };
  toc: readonly CaseStudyTocItem[];
  executiveSummary: {
    whatItIs: string;
    problemAddressed: string;
    proposedSolution: string;
  };
  problem: {
    context: string;
    identifiedNeed: string;
    difficulties: readonly CaseStudyChallengeCard[];
  };
  objectivesScope: {
    objectives: readonly string[];
    functionalScope: readonly string[];
    boundaries: readonly string[];
    boundaryNote: string;
  };
  solution: {
    approach: string;
    generalOperation: string;
    proposalValue: string;
    processingFlow?: {
      eyebrow: string;
      title: string;
      description: string;
      stages: readonly CaseStudyProcessingStage[];
    };
    workflowSteps: readonly CaseStudyWorkflowStep[];
  };
  features: {
    intro: string;
    groupKindLabel: string;
    groups: readonly CaseStudyFeatureGroup[];
    specialBlocks: readonly CaseStudySpecialBlock[];
  };
  architecture: {
    summary: string;
    layers: readonly CaseStudyArchitectureLayer[];
    connections: readonly CaseStudyArchitectureConnection[];
    principles: readonly string[];
  };
  stack: {
    intro: string;
    items: readonly CaseStudyStackItem[];
  };
  technicalDecisions: {
    intro: string;
    decisions: readonly CaseStudyDecision[];
  };
  securityEvolution?: CaseStudySecurityEvolution;
  challengesLearnings: {
    intro: string;
    items: readonly CaseStudyLearningItem[];
  };
  verifiableResults: {
    intro: string;
    implementedCapabilities: readonly string[];
    verifiedTraits: readonly string[];
    demoOperationalStatus: string;
    scopeDisclaimer: string;
  };
  screenshots: readonly ProjectScreenshot[];
}

function getScreenshotsBySlug(slug: CaseStudySlug): readonly ProjectScreenshot[] {
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);
  return project ? project.screenshots : [];
}

const PERITOIA_CASE_STUDY: CaseStudyData = {
  slug: "peritoia",
  nextSlug: "salita-feliz",
  indexLabel: "01",
  shortName: "PeritoIA",
  fullName:
    "PeritoIA — Plataforma Integral de Evaluación de Siniestros Vehiculares asistida por IA.",
  category: "Arquitectura Full-Stack · IA Supervisada",
  accentTone: "accent",
  briefDescription:
    "Plataforma web desacoplada para gestionar el ciclo completo de denuncia, análisis multimodal de evidencias, evaluación determinística de reglas y generación de informes periciales con confirmación humana obligatoria.",
  developmentContext:
    "Proyecto académico individual de Ingeniería de Software, orientado a la automatización inteligente y supervisada de la evaluación inicial de siniestros vehiculares.",
  contextShortLabel: "Proyecto individual · Ingeniería de Software",
  demoStatus: "Demo operativa en línea",
  demoUrl: "https://perito-ia.vercel.app",
  demoAccessNote:
    "Entorno de demostración: el acceso a los paneles por rol requiere autenticación; los nombres y expedientes visibles son ficticios.",
  repositoryUrl: "https://github.com/AlexandraMolina1993/PeritoIA",
  galleryNote:
    "Las capturas disponibles en el portfolio corresponden a los paneles iniciales por rol y acceso autenticado con datos ficticios de demostración. El procesamiento interno de análisis IA, motor de 6 reglas y emisión de informes PDF está documentado en las secciones técnicas anteriores y disponible para inspección en el código fuente del repositorio.",
  seo: {
    title: "PeritoIA — Caso de estudio técnico",
    description:
      "Caso de estudio de PeritoIA: plataforma full-stack de evaluación inicial de siniestros vehiculares asistida por Google Gemini, motor determinístico de 6 reglas, arquitectura en capas y supervisión humana obligatoria.",
  },
  toc: [
    { id: "resumen-ejecutivo", label: "Resumen ejecutivo", shortLabel: "Resumen" },
    { id: "problema", label: "El problema", shortLabel: "Problema" },
    { id: "objetivos-alcance", label: "Objetivos y alcance", shortLabel: "Alcance" },
    { id: "solucion", label: "La solución", shortLabel: "Solución" },
    { id: "funcionalidades", label: "Funcionalidades principales", shortLabel: "Funcionalidades" },
    { id: "arquitectura", label: "Arquitectura", shortLabel: "Arquitectura" },
    { id: "stack", label: "Stack tecnológico", shortLabel: "Stack" },
    { id: "decisiones-tecnicas", label: "Decisiones técnicas", shortLabel: "Decisiones" },
    { id: "desafios-aprendizajes", label: "Desafíos y aprendizajes", shortLabel: "Aprendizajes" },
    { id: "resultados", label: "Resultados verificables", shortLabel: "Resultados" },
    { id: "galeria", label: "Galería", shortLabel: "Galería" },
  ],
  executiveSummary: {
    whatItIs:
      "PeritoIA es una plataforma web full-stack diseñada para centralizar el registro de siniestros vehiculares, la gestión de pólizas y evidencias, y la evaluación técnica inicial con apoyo de inteligencia artificial multimodal y reglas de negocio explícitas.",
    problemAddressed:
      "La revisión inicial de un siniestro vehicular combina relatos textuales, fotografías, documentación y condiciones de póliza que suelen dispersarse en flujos manuales, dificultando la verificación ordenada de consistencia y la trazabilidad de cada paso evaluativo.",
    proposedSolution:
      "Construí un sistema con frontend y backend desacoplados, control de acceso por roles, cinco modalidades de análisis asistido mediante Google Gemini, un orquestador agéntico supervisado y un motor determinístico de seis reglas que propone acciones auditables sujetas siempre a confirmación humana.",
  },
  problem: {
    context:
      "En el dominio de seguros vehiculares, la etapa inicial de evaluación de un siniestro reúne información heterogénea: datos del asegurado, vehículo involucrado, vigencia de la póliza, descripción del hecho y archivos adjuntos (fotografías y documentos).",
    identifiedNeed:
      "Se necesitaba una herramienta capaz de ordenar ese expediente desde la denuncia hasta el informe técnico, asistiendo al analista en la lectura e interpretación de evidencias sin delegar a un modelo generativo la autoridad sobre las decisiones del negocio.",
    difficulties: [
      {
        title: "Información dispersa y multimodal",
        detail:
          "Un mismo caso combina datos estructurados (póliza, cobertura, vehículo), texto libre (relato del hecho) y archivos binarios (imágenes y documentos) que deben contrastarse de manera consistente.",
      },
      {
        title: "Riesgo de opacidad al incorporar IA",
        detail:
          "Usar un modelo de lenguaje directamente para resolver casos compromete la auditabilidad, la reproducibilidad y el control normativo del proceso pericial.",
      },
      {
        title: "Separación de permisos y responsabilidad",
        detail:
          "Asegurados, analistas y administradores intervienen en momentos distintos del expediente y requieren vistas, capacidades y límites de acceso estrictamente diferenciados.",
      },
      {
        title: "Necesidad de respaldo documental trazable",
        detail:
          "Cada revisión y decisión ejecutada sobre un expediente debe quedar registrada de forma inmutable y consolidarse en un informe técnico descargable.",
      },
    ],
  },
  objectivesScope: {
    objectives: [
      "Estructurar el ciclo de vida completo de un siniestro vehicular desde la denuncia del asegurado hasta la emisión del informe pericial en PDF.",
      "Separar estrictamente la interpretación asistida por IA (análisis de relatos, imágenes y documentos) de la lógica determinística de negocio.",
      "Garantizar supervisión humana obligatoria (Human-in-the-Loop) antes de confirmar o ejecutar cualquier propuesta de decisión sobre un expediente.",
      "Mantener trazabilidad inmutable de las decisiones y almacenamiento privado para las evidencias y los informes generados.",
    ],
    functionalScope: [
      "Autenticación y control de acceso basado en roles (RBAC) para administrador, asegurado y analista.",
      "Administración integral de asegurados, vehículos, pólizas, catálogo de coberturas y siniestros.",
      "Carga segura de evidencias multimedia en almacenamiento privado y gestión de solicitudes de evidencia adicional.",
      "Cinco modos de análisis asistido con Google Gemini, orquestador agéntico supervisado y motor determinístico de seis reglas.",
      "Confirmación o rechazo humano de propuestas, registro inmutable de decisiones y generación de informes técnicos en PDF.",
    ],
    boundaries: [
      "PeritoIA no detecta fraudes ni emite dictámenes legales vinculantes.",
      "No calcula indemnizaciones, liquidaciones económicas ni aprueba pagos.",
      "No aprueba ni rechaza siniestros de manera autónoma ni opera con autonomía total.",
      "No incluye un subsistema general de notificaciones masivas fuera de los flujos verificados del expediente.",
    ],
    boundaryNote:
      "La inteligencia artificial cumple un rol estrictamente asistivo en la etapa de análisis. Toda decisión sensible sobre el expediente requiere revisión y confirmación humana explícita.",
  },
  solution: {
    approach:
      "Adopté una arquitectura híbrida en capas que desacopla la interfaz por roles, la API REST modular, la persistencia relacional y los servicios de IA. En lugar de pedirle al modelo generativo que decida el destino de un expediente, el sistema le asigna tareas acotadas de extracción y contraste multimodal, y delega la evaluación de reglas a un motor determinístico auditable.",
    generalOperation:
      "El asegurado registra el siniestro y adjunta evidencias; el administrador supervisa el catálogo y asigna el caso; el analista ejecuta los análisis asistidos por Gemini o el orquestador supervisado, revisa la propuesta emitida por el motor de seis reglas, la confirma o rechaza con criterio profesional y genera el informe PDF técnico respaldado por un registro inmutable.",
    proposalValue:
      "La propuesta demuestra cómo integrar IA generativa en un dominio técnico sensible sin perder control, previsibilidad ni trazabilidad: cada pieza tiene un límite claro, los archivos se protegen en buckets privados y ninguna acción crítica se ejecuta sin validación humana.",
    processingFlow: {
      eyebrow: "Complementariedad técnica · De la entrada al informe",
      title: "Cómo se articulan la IA asistiva, el motor de seis reglas y la validación humana",
      description:
        "Cada etapa cumple un rol delimitado: Google Gemini interpreta evidencias multimodales, el motor determinístico evalúa reglas de negocio sin llamar al LLM y el analista conserva siempre la decisión final.",
      stages: [
        {
          step: "01",
          role: "Entradas del expediente",
          title: "Datos estructurados y evidencias",
          detail:
            "Recibe datos del asegurado, vehículo, póliza y coberturas, el relato textual del siniestro y fotografías o documentos cargados en almacenamiento privado.",
        },
        {
          step: "02",
          role: "IA asistiva · Gemini",
          title: "Interpretación multimodal",
          detail:
            "Extrae observaciones de relato, fotos y documentos, señala posibles inconsistencias y consolida un resumen estructurado bajo un orquestador de ciclos finitos.",
        },
        {
          step: "03",
          role: "Lógica determinística",
          title: "Motor de seis reglas priorizadas",
          detail:
            "Evalúa en orden estricto —sin invocar al LLM— suficiencia de datos, inconsistencias críticas, consistencia de póliza, revisión humana, completitud y continuidad.",
        },
        {
          step: "04",
          role: "Human-in-the-Loop",
          title: "Confirmación humana obligatoria",
          detail:
            "El flujo se detiene ante cualquier propuesta de acción: el analista revisa los fundamentos y confirma o rechaza explícitamente el cambio de estado.",
        },
        {
          step: "05",
          role: "Salidas verificables",
          title: "Trazabilidad e informe PDF",
          detail:
            "Registra la decisión en un log inmutable de solo inserción y genera el informe técnico pericial en PDF resguardado en bucket privado.",
        },
      ],
    },
    workflowSteps: [
      {
        step: "01",
        title: "Denuncia y carga de evidencias",
        detail:
          "El asegurado completa los datos del siniestro sobre una póliza registrada, carga fotografías o documentos en almacenamiento privado y confirma el alta del expediente.",
      },
      {
        step: "02",
        title: "Asignación y verificación de cobertura",
        detail:
          "El administrador gestiona la bandeja global y deriva el caso a un analista, quien verifica el detalle del expediente y las coberturas activas aplicables.",
      },
      {
        step: "03",
        title: "Análisis multimodal y orquestación supervisada",
        detail:
          "El analista ejecuta las cinco modalidades de análisis con Gemini (o un ciclo controlado del orquestador agéntico), obteniendo resultados estructurados y persistidos.",
      },
      {
        step: "04",
        title: "Motor determinístico de seis reglas",
        detail:
          "El backend evalúa seis reglas priorizadas sin invocar al LLM durante la decisión, proponiendo una acción concreta y registrando sus fundamentos.",
      },
      {
        step: "05",
        title: "Confirmación humana, trazabilidad e informe PDF",
        detail:
          "El analista confirma o rechaza la propuesta; al ejecutarse, se guarda un registro inmutable de auditoría y se emite el informe técnico en PDF en almacenamiento privado.",
      },
    ],
  },
  features: {
    intro:
      "La plataforma organiza sus capacidades en tres perfiles operativos con permisos específicos y un núcleo técnico que combina análisis multimodal asistido, orquestación supervisada y reglas determinísticas.",
    groupKindLabel: "Capacidades verificadas por rol",
    groups: [
      {
        title: "Administrador",
        badge: "Gestión global",
        summary:
          "Supervisión integral de la operación, administración de entidades maestras y derivación de expedientes a analistas.",
        items: [
          "Gestión de asegurados y supervisión de perfiles registrados.",
          "Gestión de vehículos asociados a clientes y pólizas.",
          "Gestión de pólizas y coberturas vigentes o inactivas.",
          "Gestión integral de siniestros y asignación de casos a analistas.",
          "Administración del catálogo operativo de coberturas.",
        ],
      },
      {
        title: "Asegurado",
        badge: "Portal de autogestión",
        summary:
          "Entorno restringido a recursos propios para administrar datos personales, denunciar siniestros y dar seguimiento a sus expedientes.",
        items: [
          "Gestión de perfil personal.",
          "Registro y consulta de vehículos propios.",
          "Consulta de pólizas asociadas y sus coberturas.",
          "Denuncia de siniestros con adjunto de evidencias.",
          "Consulta de estados del expediente e informes disponibles.",
          "Respuesta a solicitudes de evidencia adicional emitidas durante la evaluación.",
        ],
      },
      {
        title: "Analista",
        badge: "Espacio pericial",
        summary:
          "Mesa de trabajo orientada a los casos asignados, con soporte de IA multimodal, evaluación determinística y control humano final.",
        items: [
          "Dashboard de seguimiento de carga de trabajo pericial.",
          "Consulta detallada de casos asignados y sus evidencias.",
          "Consulta del catálogo de coberturas y verificación de coberturas activas.",
          "Ejecución de análisis asistidos por IA y del orquestador supervisado.",
          "Revisión, confirmación o rechazo de propuestas del motor determinístico y generación de informes PDF.",
        ],
      },
    ],
    specialBlocks: [
      {
        eyebrow: "Inteligencia Artificial asistiva · Google Gemini",
        title: "Cinco modalidades de análisis multimodal y orquestador supervisado",
        description:
          "El backend encapsula la integración con Google Gemini para ejecutar cinco análisis independientes y consolidarlos bajo un orquestador supervisado que observa el estado del expediente, selecciona el siguiente paso técnico con control determinístico y se detiene ante espera de evidencia o revisión humana.",
        items: [
          {
            title: "Análisis de relato",
            tag: "Modalidad 01",
            detail:
              "Estructura hechos declarados, actores mencionados, posibles omisiones y observaciones sobre el relato del siniestro.",
          },
          {
            title: "Análisis de imágenes",
            tag: "Modalidad 02",
            detail:
              "Inspección multimodal de fotografías adjuntas para describir daños visibles y contrastarlos con el relato registrado.",
          },
          {
            title: "Análisis de documentos",
            tag: "Modalidad 03",
            detail:
              "Revisión estructurada de documentación respaldatoria cargada en el expediente (cédulas, licencias o denuncias).",
          },
          {
            title: "Detección de inconsistencias",
            tag: "Modalidad 04",
            detail:
              "Cruce de datos entre relato, póliza, fechas y evidencias para señalar discrepancias que el analista debe revisar.",
          },
          {
            title: "Evaluación integral",
            tag: "Modalidad 05",
            detail:
              "Consolida los análisis previos en un resumen estructurado, identificando faltantes y observaciones relevantes.",
          },
          {
            title: "Orquestador agéntico supervisado",
            tag: "Control de flujo",
            detail:
              "Ejecuta ciclos finitos y auditables paso a paso, con detección de bucles y pausa obligatoria cuando falta evidencia o confirmación humana.",
          },
        ],
      },
      {
        eyebrow: "Lógica determinística y auditoría",
        title: "Motor de seis reglas, confirmación humana e informes inmutables",
        description:
          "Una vez reunidos los análisis, el motor determinístico evalúa seis reglas en orden estricto de prioridad sin invocar a Gemini. La propuesta resultante requiere confirmación humana antes de impactar el estado del caso.",
        items: [
          {
            title: "Evaluación por prioridad (6 reglas)",
            tag: "Determinístico",
            detail:
              "Sin invocar al LLM, aplica en orden estricto 6 reglas sobre el expediente y los análisis previos: (1) insuficiencia de información, (2) inconsistencias críticas, (3) consistencia de póliza, (4) exigencia de revisión humana, (5) completitud del caso y (6) continuidad del análisis.",
          },
          {
            title: "Confirmación humana obligatoria",
            tag: "Human-in-the-Loop",
            detail:
              "El analista debe confirmar o rechazar explícitamente la propuesta antes de que el sistema ejecute la transición de estado del expediente.",
          },
          {
            title: "Registros inmutables e informes PDF",
            tag: "Trazabilidad",
            detail:
              "Cada ejecución genera una traza de solo inserción en el log de decisiones y permite emitir informes técnicos en PDF almacenados en un bucket privado.",
          },
        ],
      },
    ],
  },
  architecture: {
    summary:
      "PeritoIA separa completamente el frontend SPA del servidor backend REST. El backend implementa 14 módulos REST activos estructurados bajo el patrón Router → Controller → Service → Repository, apoyado en middlewares de autenticación JWT, autorización RBAC, validación estricta y servicios externos encapsulados.",
    layers: [
      {
        id: "frontend",
        tag: "Capa 01 · Cliente Web",
        title: "Frontend desacoplado por roles",
        subtitle: "React · TypeScript · Vite · Tailwind CSS",
        tone: "accent",
        items: [
          "Rutas protegidas y control de vistas diferenciadas para asegurado, analista y administrador.",
          "Consumo de la API REST con envío de token JWT y manejo estructurado de respuestas.",
          "Flujos dedicados para denuncia, gestión de catálogos, revisión pericial y descarga de informes.",
        ],
      },
      {
        id: "backend",
        tag: "Capa 02 · API REST (14 módulos activos)",
        title: "Backend modular en capas",
        subtitle: "Node.js · Express · Router → Controller → Service → Repository",
        tone: "neutral",
        items: [
          "Router y middlewares: autenticación JWT, autorización RBAC, manejo centralizado de errores y validación de archivos.",
          "Controller y Service: validación de contratos de entrada, reglas de negocio, orquestador supervisado y motor determinístico de 6 reglas.",
          "Repository y generación documental: acceso encapsulado a PostgreSQL, generación de informes PDF y registros inmutables de decisiones.",
        ],
      },
      {
        id: "persistence",
        tag: "Capa 03 · Persistencia y Seguridad",
        title: "Supabase Auth, PostgreSQL y Storage privado",
        subtitle: "Identidad · Modelo relacional · Archivos protegidos",
        tone: "neutral",
        items: [
          "Supabase Auth para autenticación y verificación de sesiones JWT.",
          "PostgreSQL relacional para asegurados, vehículos, pólizas, coberturas, siniestros, análisis y registros inmutables de decisiones.",
          "Buckets privados en Supabase Storage para evidencias multimedia e informes PDF accedidos mediante URLs firmadas temporales.",
        ],
      },
      {
        id: "ai-integration",
        tag: "Capa 04 · Integración Externa de IA",
        title: "Google Gemini (Análisis Multimodal)",
        subtitle: "Proveedor desacoplado de IA generativa",
        tone: "accent",
        items: [
          "Cinco modalidades especializadas: relato, imágenes, documentos, inconsistencias y evaluación integral.",
          "Aislado detrás de una capa de servicio para evitar acoplar la lógica de dominio al proveedor.",
          "Participa únicamente en el análisis; nunca interviene en la evaluación del motor determinístico.",
        ],
      },
    ],
    connections: [
      {
        from: "Frontend (React + Vite)",
        to: "Backend (Express REST)",
        mechanism: "HTTP / JSON + JWT",
        detail:
          "Todas las operaciones de negocio, carga de evidencias y ejecución de análisis atraviesan los 14 módulos REST protegidos por RBAC.",
      },
      {
        from: "Backend (Services & Repositories)",
        to: "Supabase (Auth, PostgreSQL, Storage)",
        mechanism: "Consultas relacionales + Signed URLs",
        detail:
          "Persistencia estructurada, verificación de propiedad de recursos por usuario autenticado y acceso temporal a archivos privados.",
      },
      {
        from: "Backend (Módulo de Análisis IA)",
        to: "Google Gemini API",
        mechanism: "Análisis multimodal estructurado",
        detail:
          "Procesamiento de relatos, imágenes y documentos con salida estructurada y degradación controlada cuando el servicio no está disponible.",
      },
    ],
    principles: [
      "Separación estricta de responsabilidades mediante Router → Controller → Service → Repository.",
      "Desacoplamiento entre inferencia probabilística (Gemini) y evaluación determinística (motor de 6 reglas).",
      "Verificación de propiedad y permisos en el servidor según el rol autenticado.",
      "Trazabilidad de solo inserción para decisiones e informes almacenados en buckets privados.",
    ],
  },
  stack: {
    intro:
      "Cada tecnología del proyecto fue seleccionada para sostener la separación frontend/backend, el tipado de punta a punta y la integración controlada con persistencia relacional e IA multimodal.",
    items: [
      {
        name: "React",
        category: "Frontend",
        role: "Construcción de los paneles interactivos para asegurado, analista y administrador.",
        rationale:
          "Permite componer interfaces por rol reutilizando layouts, rutas protegidas y estados de formulario complejos con claridad.",
      },
      {
        name: "TypeScript",
        category: "Frontend y Backend",
        role: "Tipado estático compartido a lo largo de la interfaz y los 14 módulos REST del servidor.",
        rationale:
          "Reduce errores en contratos de datos entre capas, especialmente en estados de expedientes, salidas de análisis y reglas de decisión.",
      },
      {
        name: "Vite",
        category: "Build & Tooling",
        role: "Entorno de desarrollo y empaquetado optimizado del cliente SPA.",
        rationale:
          "Aporta arranque rápido y builds livianos en una arquitectura donde el frontend se despliega desacoplado del backend.",
      },
      {
        name: "Tailwind CSS",
        category: "Estilos",
        role: "Sistema de diseño consistente para tableros, tablas de seguimiento y vistas por rol.",
        rationale:
          "Agiliza la maquetación responsiva y mantiene coherencia visual sin arrastrar hojas de estilo difíciles de mantener.",
      },
      {
        name: "Node.js",
        category: "Backend",
        role: "Entorno de ejecución del servidor de negocio, validaciones de archivos y generación de PDFs.",
        rationale:
          "Unifica el lenguaje con el frontend en TypeScript y ofrece un ecosistema maduro para APIs REST e integración de SDKs.",
      },
      {
        name: "Express",
        category: "Backend",
        role: "Enrutamiento modular, cadena de middlewares (JWT, RBAC, manejo de errores) y capa HTTP.",
        rationale:
          "Su estructura minimalista permitió modelar explícitamente el patrón Router → Controller → Service → Repository sin sobrecarga del framework.",
      },
      {
        name: "Supabase",
        category: "Datos, Auth y Storage",
        role: "Autenticación de usuarios (Supabase Auth), base de datos relacional PostgreSQL y Storage privado.",
        rationale:
          "Resuelve identidad, integridad relacional y resguardo privado de evidencias e informes PDF dentro de una plataforma integrada.",
      },
      {
        name: "Google Gemini",
        category: "IA Multimodal",
        role: "Análisis asistido de relatos, imágenes, documentos, inconsistencias y evaluación integral.",
        rationale:
          "Ofrece capacidades multimodales nativas para procesar texto, fotos y documentos dentro de un único proveedor encapsulado.",
      },
    ],
  },
  technicalDecisions: {
    intro:
      "Al diseñar PeritoIA prioricé que la incorporación de inteligencia artificial fortaleciera el trabajo técnico sin sacrificar control ni auditabilidad. Estas fueron las decisiones centrales que guiaron la arquitectura.",
    decisions: [
      {
        title: "Separar inteligencia artificial de reglas determinísticas",
        decision:
          "Aislé a Google Gemini exclusivamente en la etapa de análisis multimodal y construí un motor independiente de seis reglas puras para emitir propuestas de decisión.",
        rationale:
          "Las reglas de negocio requieren resultados reproducibles y explicables. Separar ambos planos evita que variaciones en el modelo de lenguaje alteren criterios operativos del expediente.",
      },
      {
        title: "Organizar el backend en capas explícitas",
        decision:
          "Estructuré los 14 módulos REST bajo el flujo Router → Controller → Service → Repository.",
        rationale:
          "Mantener aislados el enrutamiento HTTP, la validación de entradas, la lógica de negocio y el acceso a datos facilita probar cada capa y evolucionar el sistema sin acoplamientos.",
      },
      {
        title: "Exigir confirmación humana en decisiones sensibles",
        decision:
          "Diseñé tanto el motor de decisiones como el orquestador agéntico para detenerse y solicitar confirmación o rechazo del analista antes de ejecutar cambios de estado.",
        rationale:
          "En la evaluación de siniestros, la responsabilidad final recae en una persona. El software acelera la revisión y ordena el criterio, pero no reemplaza la decisión pericial.",
      },
      {
        title: "Garantizar trazabilidad inmutable de decisiones",
        decision:
          "Implementé registros de auditoría de solo inserción para documentar cada propuesta, confirmación, rechazo o ejecución junto con su contexto sanitizado.",
        rationale:
          "Un sistema asistido por IA necesita reconstruir con exactitud qué se evaluó, qué regla intervino y quién validó cada paso, sin permitir alteraciones posteriores del historial.",
      },
      {
        title: "Estructurar persistencia relacional y evidencias en almacenamiento privado",
        decision:
          "Separé los metadatos en PostgreSQL del almacenamiento binario en buckets privados de Supabase Storage con acceso temporal controlado y validación de archivos.",
        rationale:
          "Las fotografías y documentos de un siniestro son información sensible; mantenerlos fuera de buckets públicos y validar su contenido reduce riesgos de exposición y manipulación.",
      },
    ],
  },
  challengesLearnings: {
    intro:
      "Construir una plataforma con múltiples roles, carga multimedia e integración de IA planteó desafíos concretos de diseño e integración que moldearon mi enfoque de ingeniería.",
    items: [
      {
        challenge:
          "Evitar que la orquestación de análisis con IA derivara en ciclos impredecibles o acciones fuera de control.",
        solution:
          "Diseñé un orquestador supervisado con algoritmo determinístico de selección de paso, huella digital del contexto, límite de iteraciones, detección de bucles y paradas obligatorias ante espera de evidencia o revisión humana.",
        learning:
          "Comprendí que un flujo agéntico confiable en software empresarial depende menos de darle libertad al modelo y más de diseñar estados finitos, límites claros y puntos de control humano.",
      },
      {
        challenge:
          "Coordinar permisos diferenciados entre asegurado, analista y administrador a través de 14 módulos REST.",
        solution:
          "Combiné middlewares de autenticación JWT y RBAC con verificación de propiedad en el servidor a partir del usuario autenticado, complementado por rutas protegidas por rol en el frontend.",
        learning:
          "Reforcé la disciplina de no confiar en controles visuales ni en identificadores enviados por el cliente: la autorización real siempre se valida en la capa de servidor.",
      },
      {
        challenge:
          "Integrar evidencias multimedia, análisis asistido y generación de informes PDF manteniendo consistencia ante operaciones concurrentes o fallos externos.",
        solution:
          "Encapsulé los proveedores de almacenamiento e IA, incorporé validación de tipos reales de archivo, bloqueo para generación de informes y degradación controlada cuando las credenciales de servicios externos no están disponibles.",
        learning:
          "Aprendí a diseñar las integraciones externas como fronteras fallibles, priorizando contratos limpios y respuestas controladas por sobre suposiciones optimistas.",
      },
    ],
  },
  verifiableResults: {
    intro:
      "Los resultados de PeritoIA se reflejan en capacidades funcionales y estructurales verificables directamente en el código auditado y en la demo publicada, sin recurrir a métricas estimadas.",
    implementedCapabilities: [
      "Plataforma full-stack con frontend (React + TypeScript + Vite) y backend (Node.js + Express) desacoplados.",
      "14 módulos REST activos organizados bajo Router → Controller → Service → Repository.",
      "Tres roles operativos completos: administrador, asegurado y analista, con vistas y permisos diferenciados.",
      "Cinco modalidades de análisis asistido con Google Gemini y orquestador agéntico supervisado.",
      "Motor determinístico de seis reglas priorizadas, confirmación humana obligatoria, registros inmutables de decisiones e informes técnicos en PDF.",
      "Persistencia en PostgreSQL, autenticación con Supabase Auth y resguardo de evidencias e informes en Supabase Storage privado.",
    ],
    verifiedTraits: [
      "Separación verificada entre inferencia de IA y reglas determinísticas de negocio.",
      "Trazabilidad de solo inserción en el registro de decisiones sin exposición de credenciales ni prompts crudos.",
      "Validación estricta de contratos de entrada y archivos adjuntos en la frontera del backend.",
    ],
    demoOperationalStatus:
      "Demo operativa disponible en línea en perito-ia.vercel.app y repositorio público disponible para inspección técnica en GitHub.",
    scopeDisclaimer:
      "Proyecto académico individual orientado a evaluación inicial asistida; no reemplaza peritajes formales, no calcula indemnizaciones ni realiza detección de fraudes.",
  },
  screenshots: getScreenshotsBySlug("peritoia"),
};

const SALITA_FELIZ_CASE_STUDY: CaseStudyData = {
  slug: "salita-feliz",
  nextSlug: "peritoia",
  indexLabel: "02",
  shortName: "Salita Feliz",
  fullName: "Salita Feliz — Sistema Integral de Gestión de Vacunación.",
  category: "Sistema de Gestión · Salud y Automatización",
  accentTone: "neutral",
  briefDescription:
    "Sistema web integral para administrar la operación diaria de un vacunatorio: pacientes, enfermeros, vacunas, turnos, inventario trazable por ledger con descuento transaccional, carnet digital verificable por QR, reportes epidemiológicos en PDF y tareas programadas.",
  developmentContext:
    "Proyecto académico desarrollado en el marco de la Práctica Profesionalizante, como sistema integral de gestión para un vacunatorio.",
  contextShortLabel: "Práctica Profesionalizante · Sistema de Salud",
  demoStatus: "Demo operativa en línea",
  demoUrl: "https://salita-feliz.vercel.app/",
  demoAccessNote:
    "Entorno de demostración: el panel administrativo requiere autenticación (la verificación de carnets por QR es pública); los registros visibles son ficticios.",
  repositoryUrl: "https://github.com/AlexandraMolina1993/Salita-Feliz",
  galleryNote:
    "Las capturas reflejan pantallas reales del entorno de demostración con datos ficticios de prueba (no corresponden a pacientes reales ni a estadísticas epidemiológicas oficiales).",
  seo: {
    title: "Salita Feliz — Caso de estudio técnico",
    description:
      "Caso de estudio de Salita Feliz: sistema integral de gestión de vacunación con Next.js 16, React 19, TypeScript, Supabase, inventario ledger con RPC transaccional, carnet QR, reportes epidemiológicos PDF y evolución de seguridad.",
  },
  toc: [
    { id: "resumen-ejecutivo", label: "Resumen ejecutivo", shortLabel: "Resumen" },
    { id: "problema", label: "El problema", shortLabel: "Problema" },
    { id: "objetivos-alcance", label: "Objetivos y alcance", shortLabel: "Alcance" },
    { id: "solucion", label: "La solución", shortLabel: "Solución" },
    { id: "funcionalidades", label: "Funcionalidades principales", shortLabel: "Funcionalidades" },
    { id: "arquitectura", label: "Arquitectura", shortLabel: "Arquitectura" },
    { id: "stack", label: "Stack tecnológico", shortLabel: "Stack" },
    { id: "decisiones-tecnicas", label: "Decisiones técnicas", shortLabel: "Decisiones" },
    { id: "auditoria-seguridad", label: "Auditoría y evolución de seguridad", shortLabel: "Seguridad" },
    { id: "desafios-aprendizajes", label: "Desafíos y aprendizajes", shortLabel: "Aprendizajes" },
    { id: "resultados", label: "Resultados verificables", shortLabel: "Resultados" },
    { id: "galeria", label: "Galería", shortLabel: "Galería" },
  ],
  executiveSummary: {
    whatItIs:
      "Salita Feliz es una aplicación web integral construida sobre Next.js 16 y Supabase para centralizar la gestión operativa, el control de stock de dosis, el seguimiento epidemiológico y la documentación de vacunación de un vacunatorio.",
    problemAddressed:
      "La gestión de un centro de vacunación exige coordinar agendas de turnos, historial de pacientes, disponibilidad real de dosis y recordatorios preventivos; cuando estos procesos se llevan en planillas aisladas, surgen desfasajes de inventario, pérdida de trazabilidad y baja visibilidad sobre la cobertura por cohorte.",
    proposedSolution:
      "Desarrollé una plataforma administrativa unificada que respalda el inventario mediante un ledger de movimientos y descuento transaccional por RPC en PostgreSQL, emite carnets digitales con verificación pública mediante QR, genera cuatro reportes exportables a PDF y ejecuta tres automatizaciones programadas con Vercel Cron y asistencia de IA generativa para comunicaciones.",
  },
  problem: {
    context:
      "Un vacunatorio combina trabajo clínico-administrativo cotidiano (alta de pacientes, asignación de enfermeros, programación de turnos y registro de aplicaciones) con controles sensibles de inventario biológico y seguimiento preventivo según la edad del paciente.",
    identifiedNeed:
      "Resultaba necesario unificar la operación en un solo sistema que evitara inconsistencias entre las dosis aplicadas y el stock disponible, facilitara la verificación rápida del carnet de vacunación y ofreciera herramientas de seguimiento operativo y epidemiológico.",
    difficulties: [
      {
        title: "Consistencia del inventario de dosis",
        detail:
          "Registrar una vacunación y descontar stock como operaciones separadas expone al sistema a desajustes de inventario y falta de historial auditable de ingresos y egresos.",
      },
      {
        title: "Seguimiento preventivo y continuidad de turnos",
        detail:
          "Recordar turnos próximos, anticipar quiebres de stock y detectar hitos del calendario de vacunación por edad demanda tareas periódicas sistemáticas difíciles de sostener manualmente.",
      },
      {
        title: "Validación accesible del comprobante de vacunación",
        detail:
          "Pacientes e instituciones necesitan una forma sencilla y directa de verificar la autenticidad de un carnet de vacunación sin requerir acceso al panel administrativo.",
      },
      {
        title: "Lectura epidemiológica estructurada",
        detail:
          "Sin consolidación por cohortes etarias y referencias provinciales o regionales, el personal administrativo carece de contexto claro para preparar informes de cobertura.",
      },
    ],
  },
  objectivesScope: {
    objectives: [
      "Centralizar la administración de pacientes, enfermeros, vacunas, turnos y registros de vacunación en un entorno web unificado.",
      "Modelar el stock de vacunas mediante un ledger de movimientos con descuento transaccional de dosis en PostgreSQL para asegurar integridad de datos.",
      "Proveer un carnet digital con código QR acompañado de una ruta pública de verificación.",
      "Incorporar reportes epidemiológicos exportables a PDF y automatizaciones programadas para recordatorios, seguimiento de stock y calendario preventivo.",
    ],
    functionalScope: [
      "Gestión administrativa de pacientes, personal de enfermería, catálogo de vacunas, turnos y registro de vacunaciones.",
      "Control de inventario basado en ledger de movimientos con descuento transaccional vía función RPC en PostgreSQL.",
      "Emisión de carnet digital con código QR y pantalla pública de verificación del carnet.",
      "Cuatro reportes exportables en PDF, incluyendo vigilancia y comparativas epidemiológicas por provincia y cohorte.",
      "Tres tareas programadas con Vercel Cron e integración con Google Gemini para redacción de determinadas comunicaciones y alertas.",
    ],
    boundaries: [
      "Los registros visibles en la demo y en las capturas corresponden a datos ficticios de prueba; no constituyen estadísticas epidemiológicas ni historias clínicas reales.",
      "Las tareas programadas combinan reglas determinísticas y cálculos matemáticos con redacción asistida por IA en mensajes específicos; no operan como agentes autónomos con toma de decisiones clínicas.",
      "La aplicación está concebida como proyecto académico de Práctica Profesionalizante y no reemplaza sistemas sanitarios oficiales ni historias clínicas certificadas.",
    ],
    boundaryNote:
      "La distinción entre lógica determinística/matemática y asistencia generativa de textos se mantiene explícita en todo el sistema para preservar previsibilidad operativa.",
  },
  solution: {
    approach:
      "Elegí una arquitectura unificada en Next.js 16 (App Router) integrada con Supabase para resolver interfaz administrativa, rutas públicas de verificación, endpoints programados y persistencia relacional en PostgreSQL dentro de un mismo repositorio estructurado.",
    generalOperation:
      "Desde el panel administrativo se gestionan pacientes, enfermeros, vacunas y turnos. Al completarse un turno, una función RPC transaccional en PostgreSQL registra la vacunación y asienta el movimiento de consumo en el ledger de stock. A partir de esos datos, el sistema habilita el carnet digital con QR verificable, alimenta los cuatro reportes PDF y ejecuta las tres tareas programadas mediante Vercel Cron.",
    proposalValue:
      "Salita Feliz integra en una misma solución prácticas de integridad transaccional en base de datos, generación documental verificable, visualización epidemiológica y automatizaciones periódicas con un uso acotado y transparente de IA generativa.",
    processingFlow: {
      eyebrow: "Separación de responsabilidades técnicas",
      title: "Distinción entre transacciones, reglas, cálculos matemáticos e IA generativa",
      description:
        "Cada capa del sistema utiliza el mecanismo técnico más adecuado y verificable, evitando delegar lógica crítica o determinística a modelos generativos.",
      stages: [
        {
          step: "01",
          role: "Transacción PostgreSQL",
          title: "Operación diaria y ledger RPC",
          detail:
            "Gestiona pacientes, enfermeros, vacunas y turnos; al registrar una dosis, una función RPC descuenta el stock de forma atómica sobre el ledger de movimientos.",
        },
        {
          step: "02",
          role: "Automatizaciones programadas",
          title: "Tres tareas con Vercel Cron",
          detail:
            "Orquesta ejecuciones periódicas sin intervención manual para recordatorios de turnos, seguimiento de cobertura de stock y avisos del calendario preventivo.",
        },
        {
          step: "03",
          role: "Reglas y cálculos exactos",
          title: "Lógica determinística y matemática",
          detail:
            "El calendario preventivo evalúa hitos por edad mediante reglas explícitas, y la proyección de días de stock se calcula matemáticamente sobre el consumo del ledger.",
        },
        {
          step: "04",
          role: "IA generativa acotada + salidas",
          title: "Redacción asistida, QR y 4 PDFs",
          detail:
            "Google Gemini asiste únicamente en redactar mensajes y alertas a partir de datos ya calculados; las salidas verificables incluyen carnet QR público y 4 reportes PDF.",
        },
      ],
    },
    workflowSteps: [
      {
        step: "01",
        title: "Alta operativa y agenda de turnos",
        detail:
          "El administrador registra pacientes, personal de enfermería y catálogo de vacunas, y programa los turnos de atención desde el panel central.",
      },
      {
        step: "02",
        title: "Aplicación y descuento transaccional (RPC)",
        detail:
          "Al registrar la vacunación, una función RPC de PostgreSQL actualiza el turno, persiste la dosis aplicada y registra el movimiento de salida en el ledger de inventario.",
      },
      {
        step: "03",
        title: "Carnet digital y verificación pública por QR",
        detail:
          "Cada paciente dispone de un carnet digital con código QR que enlaza a una vista pública para validar las vacunaciones asentadas.",
      },
      {
        step: "04",
        title: "Reportes epidemiológicos y exportación PDF",
        detail:
          "El módulo de reportes consolida indicadores operativos y comparativas de cobertura por provincia y cohorte etaria, exportables en cuatro documentos PDF.",
      },
      {
        step: "05",
        title: "Automatizaciones programadas (Vercel Cron)",
        detail:
          "Tres procesos programados ejecutan recordatorios de turnos, proyección matemática de stock y detección determinística de hitos preventivos por edad.",
      },
    ],
  },
  features: {
    intro:
      "El sistema cubre el ciclo operativo del vacunatorio desde la gestión diaria hasta la reportería y las tareas programadas, manteniendo separadas las reglas determinísticas de la asistencia de IA generativa.",
    groupKindLabel: "Módulos funcionales verificados",
    groups: [
      {
        title: "Gestión clínico-administrativa",
        badge: "Operación diaria",
        summary:
          "Administración centralizada de las entidades principales del vacunatorio desde un entorno autenticado.",
        items: [
          "Gestión de pacientes con búsqueda, clasificación etaria y consulta de historial.",
          "Gestión de enfermeros y seguimiento de asignaciones.",
          "Gestión del catálogo de vacunas y parámetros mínimos de stock.",
          "Gestión de turnos y registro estructurado de vacunaciones aplicadas.",
        ],
      },
      {
        title: "Inventario ledger y transacciones RPC",
        badge: "Integridad de datos",
        summary:
          "Control trazable de existencias basado en movimientos en lugar de ediciones manuales sin respaldo.",
        items: [
          "Inventario modelado sobre un ledger de movimientos de entrada y consumo.",
          "Descuento transaccional de dosis mediante RPC de PostgreSQL al completar una vacunación.",
          "Cálculo consistente de stock disponible a partir del historial de movimientos.",
        ],
      },
      {
        title: "Carnet digital y verificación pública",
        badge: "Acceso ciudadano",
        summary:
          "Documentación verificable del historial de dosis aplicadas accesible mediante código QR.",
        items: [
          "Emisión de carnet digital con código QR asociado al registro del paciente.",
          "Vista pública de verificación del carnet sin necesidad de iniciar sesión administrativa.",
          "Sincronización directa con las vacunaciones registradas en la base de datos.",
        ],
      },
      {
        title: "Panel de control y monitoreo",
        badge: "Seguimiento",
        summary:
          "Visibilidad operativa de la actividad del vacunatorio, notificaciones en tiempo real y auditoría de ejecuciones.",
        items: [
          "Panel principal con indicadores de pacientes, enfermeros, turnos y ritmo de vacunación.",
          "Soporte de notificaciones actualizadas mediante Supabase Realtime.",
          "Módulo de auditoría y monitoreo para revisar alertas despachadas y ejecutar controles manuales.",
        ],
      },
    ],
    specialBlocks: [
      {
        eyebrow: "Vercel Cron · Lógica determinística, matemática y redacción asistida",
        title: "Automatizaciones programadas con asistencia de IA generativa",
        description:
          "El sistema ejecuta tres tareas programadas mediante Vercel Cron. Cada proceso se apoya en consultas, reglas o cálculos verificables; Google Gemini interviene específicamente en la redacción de determinadas comunicaciones y alertas, no como agente autónomo de decisión.",
        items: [
          {
            title: "1. Recordatorios de turnos",
            tag: "Vercel Cron + Gemini",
            detail:
              "Identifica turnos próximos para enviar recordatorios anticipados, generar recomendaciones personalizadas y despachar comunicaciones al paciente.",
          },
          {
            title: "2. Stock predictivo",
            tag: "Cálculo matemático",
            detail:
              "Calcula el ritmo de consumo reciente a partir del ledger de movimientos, proyecta días de cobertura disponibles y elabora recomendaciones de reposición cuando se acerca el umbral mínimo.",
          },
          {
            title: "3. Calendario preventivo",
            tag: "Reglas determinísticas",
            detail:
              "Identifica hitos de vacunación correspondientes a la edad de cada paciente mediante reglas determinísticas basadas en el calendario de vacunación y envía invitaciones preventivas.",
          },
        ],
        footnote:
          "Aclaración técnica: aunque en la interfaz de demostración el módulo de monitoreo exhibe el encabezado visual «Auditoría & Monitoreo de Agentes IA», estos tres procesos son automatizaciones programadas con Vercel Cron y no agentes autónomos de IA. El calendario preventivo aplica reglas determinísticas, la autonomía de stock se calcula matemáticamente y Gemini asiste únicamente en la redacción de determinadas comunicaciones.",
      },
      {
        eyebrow: "Vigilancia y documentación descargable",
        title: "Cuatro reportes epidemiológicos exportables a PDF",
        description:
          "El módulo de reportes ofrece vistas analíticas y generación de cuatro informes exportables en PDF (vacunas, pacientes, enfermeros y vigilancia epidemiológica) para documentar la actividad del centro.",
        items: [
          {
            title: "Comparativas por provincia y referencias regionales",
            tag: "Cobertura",
            detail:
              "Permite contrastar la cobertura registrada en el sistema por jurisdicción provincial frente a referencias regionales almacenadas.",
          },
          {
            title: "Gráficos por cohorte etaria",
            tag: "Visualización",
            detail:
              "Representa la distribución y cobertura por grupos etarios (lactantes, adolescentes y adultos mayores) para facilitar la lectura operativa.",
          },
          {
            title: "Insights clínicos y exportación PDF",
            tag: "4 informes PDF",
            detail:
              "Sintetiza hallazgos comparativos de brecha o cumplimiento y permite descargar los cuatro reportes estructurados en formato PDF.",
          },
        ],
        footnote:
          "Nota sobre los datos: los valores mostrados en la demostración operativa y en las capturas de pantalla corresponden a datos de prueba y demostración, no a estadísticas epidemiológicas reales.",
      },
    ],
  },
  architecture: {
    summary:
      "Salita Feliz emplea una arquitectura web integrada en Next.js 16 (App Router) con TypeScript y React 19, conectada a Supabase como plataforma de base de datos PostgreSQL, autenticación, almacenamiento de archivos y eventos en tiempo real, más tareas programadas mediante Vercel Cron e integración con Google Gemini para redacción de mensajes.",
    layers: [
      {
        id: "app-ui",
        tag: "Capa 01 · Interfaz y Rutas",
        title: "Next.js 16 App Router + React 19",
        subtitle: "Panel administrativo · Verificación pública QR · Reportes PDF",
        tone: "neutral",
        items: [
          "Panel administrativo modular para pacientes, enfermeros, vacunas, turnos, reportes y monitoreo.",
          "Ruta pública dedicada para la verificación del carnet digital mediante código QR.",
          "Visualizaciones por cohorte y exportación de los cuatro reportes en PDF.",
        ],
      },
      {
        id: "server-layer",
        tag: "Capa 02 · Servicios y Endpoints",
        title: "API Routes, Server Actions y Servicios de Dominio",
        subtitle: "TypeScript · Lógica operativa · Automatizaciones",
        tone: "accent",
        items: [
          "Servicios especializados para vacunas, epidemiología, recordatorios de turnos, proyección matemática de stock y calendario preventivo.",
          "Endpoints dedicados para despacho de comunicaciones, consulta de registros y ejecución de tareas programadas.",
          "Separación entre consultas de dominio, cálculos matemáticos, reglas determinísticas y llamadas a IA generativa.",
        ],
      },
      {
        id: "supabase-core",
        tag: "Capa 03 · Plataforma de Datos",
        title: "Supabase (PostgreSQL, Auth, Storage y Realtime)",
        subtitle: "Ledger transaccional · RPC · Tiempo real",
        tone: "neutral",
        items: [
          "PostgreSQL con modelo relacional de pacientes, enfermeros, turnos, vacunaciones, referencias regionales y ledger de movimientos de stock.",
          "Función RPC en PostgreSQL para ejecutar de forma transaccional el registro de vacunación y el descuento de dosis.",
          "Supabase Auth para sesiones administrativas, Supabase Storage para archivos asociados y Supabase Realtime para notificaciones.",
        ],
      },
      {
        id: "external-automation",
        tag: "Capa 04 · Programación y Redacción Asistida",
        title: "Vercel Cron y Google Gemini",
        subtitle: "Ejecución periódica · Redacción de mensajes y alertas",
        tone: "accent",
        items: [
          "Tres trabajos programados en Vercel Cron para recordatorios de turnos, análisis de stock y calendario preventivo.",
          "Integración con Google Gemini enfocada en redactar determinadas comunicaciones, alertas y recomendaciones personalizadas.",
        ],
      },
    ],
    connections: [
      {
        from: "Panel y servicios Next.js",
        to: "PostgreSQL / RPC (Supabase)",
        mechanism: "Consultas tipadas + RPC transaccional",
        detail:
          "Operaciones CRUD del vacunatorio y ejecución atómica del registro de dosis junto con el movimiento en el ledger de stock.",
      },
      {
        from: "Vercel Cron",
        to: "Endpoints programados de Next.js",
        mechanism: "Invocación HTTP programada",
        detail:
          "Ejecución periódica de recordatorios, cálculo matemático de cobertura de stock y detección determinística de hitos preventivos.",
      },
      {
        from: "Servicios de comunicación",
        to: "Google Gemini",
        mechanism: "API de IA generativa",
        detail:
          "Asistencia en la redacción de mensajes y alertas específicas a partir de datos previamente calculados por el sistema.",
      },
    ],
    principles: [
      "Integridad de stock mediante ledger de movimientos y descuento transaccional vía RPC de PostgreSQL.",
      "Separación conceptual entre reglas determinísticas, cálculos matemáticos y redacción asistida por IA.",
      "Verificación pública desacoplada para carnets digitales con código QR.",
      "Evolución iterativa orientada al endurecimiento de seguridad y revisión arquitectónica continua.",
    ],
  },
  stack: {
    intro:
      "El stack de Salita Feliz reúne las tecnologías confirmadas en el código auditado, elegidas para construir una aplicación integral con persistencia transaccional, actualizaciones en tiempo real y automatizaciones programadas.",
    items: [
      {
        name: "Next.js 16",
        category: "Framework Full-Stack",
        role: "Enrutamiento App Router, vistas administrativas, ruta pública de verificación QR y API Routes.",
        rationale:
          "Unifica frontend y endpoints del servidor en un solo proyecto, simplificando la integración con Vercel Cron y el despliegue.",
      },
      {
        name: "React 19",
        category: "Interfaz de Usuario",
        role: "Construcción de módulos interactivos del panel, tablas de gestión, filtros y visualización de reportes.",
        rationale:
          "Permite organizar módulos complejos del vacunatorio con componentes reutilizables y respuesta ágil en formularios y filtros.",
      },
      {
        name: "TypeScript",
        category: "Lenguaje",
        role: "Tipado estático para entidades clínicas, movimientos de stock, hitos preventivos y contratos de servicios.",
        rationale:
          "Aporta claridad y seguridad al trabajar con reglas del calendario de vacunación, cálculos de stock y estructuras epidemiológicas.",
      },
      {
        name: "Tailwind CSS",
        category: "Estilos",
        role: "Sistema de estilos utilitarios para el panel administrativo, tablas de gestión, tarjetas de indicadores y vista pública del carnet.",
        rationale:
          "Permite construir interfaces responsivas y consistentes en todos los módulos operativos del vacunatorio manteniendo hojas de estilo compactas y predecibles.",
      },
      {
        name: "Supabase",
        category: "Backend-as-a-Service",
        role: "Plataforma unificada que integra base de datos, autenticación, almacenamiento y suscripciones en tiempo real.",
        rationale:
          "Reduce fricción de infraestructura en una aplicación integral sin resignar el acceso directo a las capacidades nativas de PostgreSQL.",
      },
      {
        name: "PostgreSQL",
        category: "Base de Datos Relacional",
        role: "Persistencia relacional, ledger de movimientos de inventario y funciones RPC para descuento transaccional de dosis.",
        rationale:
          "Las garantías transaccionales y funciones almacenadas de PostgreSQL son esenciales para evitar inconsistencias en el control de stock.",
      },
      {
        name: "Supabase Auth",
        category: "Autenticación",
        role: "Gestión de sesiones, acceso del panel administrativo y flujos de recuperación de contraseña.",
        rationale:
          "Centraliza la autenticación de usuarios con integración directa hacia la base de datos y las vistas protegidas.",
      },
      {
        name: "Supabase Storage",
        category: "Almacenamiento",
        role: "Resguardo de recursos y archivos asociados a los perfiles y operación del sistema.",
        rationale:
          "Evita almacenar binarios dentro de la base relacional y mantiene la gestión de archivos dentro del mismo ecosistema.",
      },
      {
        name: "Supabase Realtime",
        category: "Tiempo Real",
        role: "Actualización dinámica de notificaciones y avisos del sistema dentro del panel.",
        rationale:
          "Permite reflejar novedades operativas y alertas despachadas sin exigir recargas manuales constantes de la pantalla.",
      },
      {
        name: "Vercel Cron",
        category: "Automatización",
        role: "Ejecución periódica de las tres tareas programadas: recordatorios, stock predictivo y calendario preventivo.",
        rationale:
          "Habilita procesos programados nativos sobre los endpoints de Next.js sin necesidad de mantener un servidor de colas independiente.",
      },
      {
        name: "Google Gemini",
        category: "IA Generativa",
        role: "Asistencia en la redacción de mensajes, recomendaciones personalizadas y alertas seleccionadas.",
        rationale:
          "Mejora la claridad comunicacional hacia pacientes y operadores mientras las reglas de calendario y stock permanecen determinísticas.",
      },
    ],
  },
  technicalDecisions: {
    intro:
      "Durante el desarrollo y la revisión posterior de Salita Feliz tomé decisiones enfocadas en la integridad de los datos operativos, la claridad funcional y la trazabilidad de cada proceso.",
    decisions: [
      {
        title: "Modelar el inventario como ledger con descuento transaccional por RPC",
        decision:
          "Reemplacé la idea de sobrescribir un contador simple de stock por un registro de movimientos respaldado por una función RPC de PostgreSQL al confirmar cada vacunación.",
        rationale:
          "Registrar entradas y consumos en un ledger auditable y ejecutar el descuento de manera transaccional previene desfasajes entre dosis aplicadas y existencias reales.",
      },
      {
        title: "Separar cálculos determinísticos de la redacción asistida por IA",
        decision:
          "Mantuve los hitos del calendario preventivo sobre reglas explícitas por edad y la proyección de stock sobre fórmulas matemáticas, reservando Gemini para redactar comunicaciones específicas.",
        rationale:
          "En un entorno vinculado a salud e inventario, los criterios de elegibilidad y alertas de reposición deben ser verificables y reproducibles; la IA agrega valor en la redacción, no sustituyendo la lógica exacta.",
      },
      {
        title: "Habilitar verificación pública del carnet mediante código QR",
        decision:
          "Creé una vista pública independiente vinculada al código QR del carnet digital, separada del panel administrativo.",
        rationale:
          "Permite validar un comprobante de vacunación de forma ágil desde cualquier dispositivo sin exponer funciones ni pantallas internas de administración.",
      },
      {
        title: "Consolidar reportes comparativos exportables a PDF",
        decision:
          "Incorporé cuatro reportes estructurados y comparativas por provincia y cohorte etaria con salida directa a PDF.",
        rationale:
          "En la gestión de un vacunatorio, los indicadores no solo se consultan en pantalla: también deben poder archivarse y compartirse como informes formales.",
      },
    ],
  },
  securityEvolution: {
    eyebrow: "Aprendizaje de ingeniería · Revisión crítica",
    title: "Auditoría y evolución de seguridad",
    intro:
      "Uno de los aprendizajes más valiosos que dejó Salita Feliz ocurrió después de completar la funcionalidad principal: someter el proyecto a una revisión crítica de seguridad y arquitectura. Ese ejercicio me permitió mirar el código no solo desde lo que funciona, sino desde lo que se requiere para construir un sistema confiable.",
    pillars: [
      {
        title: "Revisión crítica de la arquitectura",
        detail:
          "Analicé el flujo completo entre interfaz, endpoints del servidor, tareas programadas y base de datos para detectar puntos donde la seguridad dependía en exceso de controles de interfaz o configuraciones permisivas.",
      },
      {
        title: "Gestión rigurosa de secretos y entornos",
        detail:
          "Identifiqué la importancia de externalizar toda credencial exclusivamente mediante variables de entorno, evitar valores de respaldo literales en código o pruebas y mantener datos sintéticos en los entornos de testing.",
      },
      {
        title: "Análisis de controles, permisos y validaciones",
        detail:
          "Revisé el principio de privilegio mínimo en la base de datos (políticas de acceso por fila y permisos por rol) y la necesidad de exigir autenticación y validación consistente en cada endpoint y acción del servidor.",
      },
      {
        title: "Higiene en registros y manejo de errores",
        detail:
          "Evalué la trazabilidad de logs y respuestas HTTP para evitar exponer detalles internos o información sensible, priorizando mensajes sanitizados y fallos controlados.",
      },
    ],
    takeaway:
      "Este proceso marcó una diferencia concreta en mi criterio profesional: implementar una funcionalidad que corre correctamente es solo la primera parte; construir software confiable implica auditar fronteras de confianza, proteger secretos desde el primer commit y validar permisos en el servidor por diseño.",
    scopeNote:
      "Esta sección documenta el proceso de revisión arquitectónica y endurecimiento como aprendizaje de ingeniería. Por criterio de responsabilidad técnica, no se exponen detalles sensibles ni se afirma que la totalidad de las mejoras analizadas en local se encuentren desplegadas en producción.",
  },
  challengesLearnings: {
    intro:
      "El desarrollo de Salita Feliz abarcó desde el modelado relacional y la reportería hasta la revisión posterior de controles de seguridad, dejando aprendizajes directos sobre ingeniería full-stack.",
    items: [
      {
        challenge:
          "Garantizar que el registro de una vacunación y el descuento de stock nunca quedaran desincronizados.",
        solution:
          "Implementé un modelo de inventario basado en ledger de movimientos junto con una función RPC transaccional en PostgreSQL que ejecuta ambos cambios de manera atómica.",
        learning:
          "Comprobé el valor de delegar operaciones críticas de consistencia a transacciones en la base de datos en lugar de encadenar múltiples llamadas independientes desde el cliente.",
      },
      {
        challenge:
          "Diseñar automatizaciones periódicas útiles sin introducir comportamientos impredecibles ni sobrecargar el proyecto con complejidad innecesaria.",
        solution:
          "Configuré tres tareas programadas con Vercel Cron apoyadas en reglas determinísticas para el calendario preventivo, cálculos matemáticos sobre el ledger para proyectar cobertura de stock y Gemini acotado a la redacción de mensajes.",
        learning:
          "Aprendí a distinguir dónde conviene aplicar lógica determinística, dónde basta un cálculo matemático transparente y dónde la IA generativa aporta claridad comunicacional.",
      },
      {
        challenge:
          "Transicionar de un prototipo académico funcional a una mirada exigente sobre seguridad, privacidad y confiabilidad.",
        solution:
          "Realicé una revisión técnica integral para planificar el fortalecimiento de controles de acceso, manejo de variables de entorno, sanitización de logs y separación de responsabilidades entre cliente y servidor.",
        learning:
          "Incorporé la seguridad como criterio transversal desde el diseño inicial de cada nuevo proyecto, y no como una verificación tardía al cierre del desarrollo.",
      },
    ],
  },
  verifiableResults: {
    intro:
      "El alcance alcanzado en Salita Feliz se respalda en los módulos construidos, su arquitectura de datos y la demostración operativa en línea, sin incorporar métricas de impacto inventadas.",
    implementedCapabilities: [
      "Gestión administrativa integral de pacientes, enfermeros, vacunas, turnos y registros de vacunación.",
      "Inventario basado en ledger de movimientos con descuento transaccional de dosis mediante RPC de PostgreSQL.",
      "Carnet digital con código QR y ruta pública de verificación del comprobante.",
      "Cuatro reportes exportables en PDF, incluyendo comparativas epidemiológicas por provincia, referencias regionales, gráficos por cohorte e insights clínicos.",
      "Tres tareas programadas con Vercel Cron (recordatorios de turnos, stock predictivo y calendario preventivo) e integración con Gemini para redacción de comunicaciones y alertas.",
      "Integración de Supabase Auth, PostgreSQL, Supabase Storage y Supabase Realtime sobre Next.js 16, React 19 y TypeScript.",
    ],
    verifiedTraits: [
      "Coherencia entre reglas determinísticas del calendario preventivo, cálculos matemáticos de stock y redacción asistida por IA.",
      "Proceso documentado de auditoría técnica y plan de fortalecimiento de seguridad como evolución de ingeniería.",
    ],
    demoOperationalStatus:
      "Demo operativa disponible en línea en salita-feliz.vercel.app y código fuente disponible en GitHub.",
    scopeDisclaimer:
      "Los datos visibles en la demo corresponden a registros de prueba y demostración; no representan pacientes reales ni estadísticas epidemiológicas oficiales.",
  },
  screenshots: getScreenshotsBySlug("salita-feliz"),
};

export const CASE_STUDIES: readonly CaseStudyData[] = [
  PERITOIA_CASE_STUDY,
  SALITA_FELIZ_CASE_STUDY,
];

export const CASE_STUDIES_BY_SLUG: Record<CaseStudySlug, CaseStudyData> = {
  peritoia: PERITOIA_CASE_STUDY,
  "salita-feliz": SALITA_FELIZ_CASE_STUDY,
};

export function getCaseStudyBySlug(slug: string): CaseStudyData | undefined {
  if (slug === "peritoia" || slug === "salita-feliz") {
    return CASE_STUDIES_BY_SLUG[slug];
  }
  return undefined;
}
