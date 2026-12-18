export interface HeroHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectSummary {
  slug: string;
  title: string;
  subtitle: string;
  anchor: boolean;
  visibility: 'publico' | 'privado_comercial' | 'privado_personal';
  visibilityLabel: string;
  period: string;
  role: string;
  summary: string;
  stack: string[];
  metrics: string[];
  repoUrl?: string;
  docsUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  healthUrl?: string;
  coverImage?: string;
  coverAlt?: string;
  caseStudyReady: boolean;
}

export interface StackGroup {
  title: string;
  items: string[];
  projects: string[];
}

export interface TrajectoryItem {
  title: string;
  organization: string;
  period: string;
  badge: string;
  description: string;
}

export interface ProfileInfo {
  fullName: string;
  shortName: string;
  role: string;
  degree: string;
  availability: string;
  tagline: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  location: string;
  cvPdfUrl?: string;
}

export const PROFILE: ProfileInfo = {
  fullName: 'Antonio Gabriel Pineda',
  shortName: 'Gabriel Pineda',
  role: 'Programador Full Stack PHP & Laravel',
  degree: 'Técnico Univ. en Programación (UTN)',
  availability: 'Disponible · Remoto AR/LATAM y Formosa',
  tagline:
    'Construyo sistemas web y móviles en producción con Laravel 13, Livewire, React/TypeScript, PostgreSQL/PostGIS e IA aplicada con evaluación y fallbacks determinísticos.',
  email: 'gabrielp2806@gmail.com',
  githubUrl: 'https://github.com/Gabiota2806',
  linkedinUrl: 'https://www.linkedin.com/in/antonio-gabriel-pineda/',
  location: 'Formosa Capital, Argentina',
  cvPdfUrl: '/cv-gabriel-pineda.pdf',
};

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    value: '10/10',
    label: 'TIF UTN · Centinela',
    detail: '759 pruebas en verde y VPS productiva activa',
  },
  {
    value: '1.474',
    label: 'Tests Pest en SaaS',
    detail: 'ERP multi-inquilino comercial en VGM (v1.4.2)',
  },
  {
    value: 'SDD + CI',
    label: 'Ingeniería verificable',
    detail: 'Specs, Docker, OWASP, SQL O(1) y agentes IA',
  },
];

export const FEATURED_PROJECTS: ProjectSummary[] = [
  {
    slug: 'centinela',
    title: 'Centinela',
    subtitle: 'Triage Digital (MTS) y Alerta Temprana Epidemiológica para CAPS',
    anchor: true,
    visibility: 'publico',
    visibilityLabel: 'Código público · VPS en vivo',
    period: '2026 · TIF UTN FRRe (10/10)',
    role: 'Full Stack, Geoespacial y QA (94/94 SP · equipo de 3)',
    summary:
      'Plataforma distribuida Edge-to-Hub para Centros de Atención Primaria de la Salud de Formosa Capital. Digitaliza el triage Manchester (5 niveles con override auditable), garantiza operación offline-first con privacidad Ley 25.326 y envía telemetría anonimizada a un Hub FastAPI con modelo Random Forest y mapa PostGIS de 113 barrios y 17 CAPS.',
    stack: [
      'Laravel 13',
      'Livewire 4',
      'PostgreSQL 18 / PostGIS',
      'Laravel Reverb',
      'FastAPI',
      'scikit-learn',
      'Docker + Caddy',
    ],
    metrics: [
      '759 pruebas en verde (PHPUnit, pytest, Node)',
      '0 avisos en composer audit · Presupuesto SQL O(1)',
      '2FA TOTP obligatorio y backups cifrados AES-256',
      '9 contenedores en ~487 MiB RAM (VPS DonWeb)',
    ],
    repoUrl: 'https://github.com/Gabiota2806/centinela',
    docsUrl: 'https://github.com/Gabiota2806/centinela-docs',
    liveUrl: 'https://caps.centinelafsa.site/sala-de-espera',
    liveLabel: 'Sala de espera en vivo',
    healthUrl: 'https://hub.centinelafsa.site/health',
    coverImage: '/images/proyectos/centinela/01-dashboard-alertas.webp',
    coverAlt: 'Dashboard epidemiológico y alertas tempranas en Centinela',
    caseStudyReady: true,
  },
  {
    slug: 'clothes-system',
    title: 'Clothes System (VGM)',
    subtitle: 'ERP SaaS Multi-Inquilino y Multi-Sucursal para Roperías',
    anchor: false,
    visibility: 'privado_comercial',
    visibilityLabel: 'Privado comercial (VGM)',
    period: '2026 · Release v1.4.2',
    role: 'Co-fundador, Arquitectura, QA y Team Lead (equipo de 3)',
    summary:
      'Producto comercial SaaS con aislamiento lógico por inquilino en 43+ tablas, POS reactivo, stock distribuido por sucursal, cuentas corrientes, impresión térmica y facturación prepaga con cascada cambiaria resiliente (DolarApi → Bluelytics → CriptoYa).',
    stack: ['Laravel 13', 'Livewire 4', 'MariaDB', 'Tailwind CSS v4', 'Pest', 'Docker Sail'],
    metrics: ['1.474 tests Pest (220 archivos)', 'Multi-Tenant + feature flags', 'Deploy CI/CD automatizado'],
    coverImage: '/images/proyectos/clothes-system/01-dashboard.webp',
    coverAlt: 'Panel principal y gestión multi-sucursal de Clothes System (datos ficticios)',
    caseStudyReady: true,
  },
  {
    slug: 'finanzas-pro',
    title: 'Organización Financiera (Finanzas Pro)',
    subtitle: 'Plataforma Web + Android de Finanzas Personales con IA y Offline-First',
    anchor: false,
    visibility: 'privado_personal',
    visibilityLabel: 'Privado personal · Web + Android',
    period: '2026 · Release v1.3.0',
    role: 'Autor único (Full Stack Web + Android)',
    summary:
      'Aplicación personal en estándar es-AR para cuentas remuneradas con acreditación diaria de TNA, bolsas presupuestarias, deudas P2P con Splitter, sincronización offline-first Last-Write-Wins, shell Android con biometría nativa y asistente Gemini proxy con purga TTL 24h y fallback determinístico.',
    stack: ['Laravel 13', 'Inertia.js', 'React 19', 'TypeScript', 'Capacitor 8', 'Gemini API'],
    metrics: ['122 tests PHPUnit + 18 E2E Playwright', 'Sync offline LWW con lockForUpdate', 'APK Android con biometría'],
    coverImage: '/images/proyectos/finanzas-pro/01-dashboard.webp',
    coverAlt: 'Dashboard financiero de Finanzas Pro con cuentas y bolsas (datos de ejemplo)',
    caseStudyReady: true,
  },
  {
    slug: 'atajaderos-formosa',
    title: 'AI LAB — Atajaderos Formosa',
    subtitle: 'Inventario Territorial Georreferenciado con Copiloto IA Human-in-the-Loop',
    anchor: false,
    visibility: 'publico',
    visibilityLabel: 'Código público · Release v1.0.0',
    period: 'Nov. 2026 · Juegos Tecnológicos Formosa',
    role: 'QA, Repo, Docker y Documentación (equipo de 5)',
    summary:
      'Monorepo dockerizado desarrollado en sprint de 1 semana para relevar atajaderos ante el fenómeno El Niño. Incluye trazabilidad de datos (OBSERVADO/REFERENCIA/SIMULADO), evidencia fotográfica sellada con SHA-256, cola offline vecinal y copiloto Gemini HITL con degradación offline.',
    stack: ['FastAPI', 'React 18 + Bun', 'TypeScript', 'PostgreSQL 18 / PostGIS', 'Leaflet', 'Gemini HITL'],
    metrics: ['37 tests pytest + Ruff + build limpio', '100 % reproducible con compose.yaml', 'Contratos SDD por rol'],
    repoUrl: 'https://github.com/Gabiota2806/atajaderos-formosa',
    coverImage: '/images/proyectos/atajaderos-formosa/01-mapa-inventario.webp',
    coverAlt: 'Mapa territorial e inventario de atajaderos en Formosa',
    caseStudyReady: true,
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Backend y Arquitectura',
    items: [
      'PHP 8.3–8.5 y Laravel 13',
      'Eloquent, Policies y Backed Enums',
      'Multi-Tenancy y Modelos Inmutables',
      'APIs REST y FastAPI (Python 3.12)',
    ],
    projects: ['Centinela', 'Clothes System', 'Finanzas Pro', 'Atajaderos'],
  },
  {
    title: 'Frontend y Móvil',
    items: [
      'Livewire 4 + Alpine.js + Blade',
      'Inertia.js + React 18/19 + TypeScript',
      'Tailwind CSS v3/v4 + Astro',
      'Capacitor 8 Android + Leaflet',
    ],
    projects: ['Centinela', 'Finanzas Pro', 'Clothes System', 'Atajaderos'],
  },
  {
    title: 'Datos, Geo e IA Aplicada',
    items: [
      'PostgreSQL 18 + PostGIS 3.7',
      'MariaDB / MySQL y Redis',
      'Gemini API (proxy, TTL y fallbacks)',
      'scikit-learn (Random Forest temporal)',
    ],
    projects: ['Centinela', 'Finanzas Pro', 'Atajaderos'],
  },
  {
    title: 'Calidad, DevOps y SDD',
    items: [
      'Docker Compose, Caddy 2 y Cloudflare',
      'VPS Ubuntu Hardening (SSH, UFW, Fail2ban)',
      'PHPUnit, Pest, Playwright, pytest y CI',
      'Spec-Driven Development con agentes IA',
    ],
    projects: ['Centinela', 'Clothes System', 'Finanzas Pro', 'Atajaderos'],
  },
];

export const TRAJECTORY_ITEMS: TrajectoryItem[] = [
  {
    title: 'Co-fundador y Desarrollador Full Stack PHP/Laravel',
    organization: 'VGM — Productos SaaS',
    period: 'Ago. 2026 – Actualidad',
    badge: 'Experiencia comercial',
    description:
      'Diseño, arquitectura, QA y liderazgo técnico de Clothes System, ERP SaaS multi-inquilino en Laravel 13 + Livewire 4 con 1.474 tests en Pest y despliegue automatizado.',
  },
  {
    title: 'Desarrollador Full Stack Independiente',
    organization: 'Proyectos Propios y a Medida',
    period: 'Mar. 2025 – Actualidad',
    badge: 'Producción real',
    description:
      'Construcción y operación end-to-end de sistemas web y Android en producción: finanzas personales con React/Capacitor/Gemini, gestión gastronómica con ruteo OSRM y caja inmutable, y plataformas con hardware RFID/QR.',
  },
  {
    title: 'Tecnicatura Universitaria en Programación (Plan 2024)',
    organization: 'UTN FRRe — Extensión Áulica Formosa (IPP)',
    period: 'Mar. 2025 – Dic. 2026',
    badge: 'Egresado · TIF 10/10',
    description:
      '1.375 horas y 120 créditos completados académicamente. Defensa final de Centinela aprobada con 10/10 el 15/12/2026 (acta administrativa en trámite para mesa de febrero 2027).',
  },
];
