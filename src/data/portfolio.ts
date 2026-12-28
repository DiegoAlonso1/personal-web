import type { ImageMetadata } from 'astro';
import agentsRunnerImg from '../assets/projects/agents-runner.jpg';
import vitalvetImg from '../assets/projects/vitalvet.jpg';
import legalAiImg from '../assets/projects/legalai.png';
import peruStarsImg from '../assets/projects/perustars.png';

export interface Skill {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  icon: string;
  alt: string;
}

export type SkillCategory =
  | 'all'
  | 'Frontend'
  | 'Backend'
  | 'Base de datos'
  | 'Cloud'
  | 'IA & Agentes'
  | 'Arquitectura'
  | 'Móvil';

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  tags?: string[];
}

export interface ProjectTech {
  name: string;
  icon: string;
}

export interface ProjectHighlight {
  label: string;
  detail: string;
}

export interface ProjectItem {
  title: string;
  period?: string;
  description: string;
  image: ImageMetadata;
  youtubeUrl?: string;
  githubUrl?: string;
  detailsSummary?: string;
  highlights?: ProjectHighlight[];
  stackNote?: string;
  techs: ProjectTech[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export const siteProfile = {
  name: 'Diego Alonso Olivera',
  role: 'Ingeniero de Software · Desarrollador Fullstack & IA',
  location: 'Lima, Perú · Titulado UPC (Quinto Superior)',
  summary:
    'Ingeniero de Software titulado con ~4 años de experiencia construyendo aplicaciones web, APIs escalables y automatizaciones con inteligencia artificial en entornos corporativos y freelance. Enfocado en resolver problemas reales combinando arquitectura limpia, sistemas confiables e integración práctica de agentes y LLMs.',
  siteTitle: 'Diego Alonso Olivera - Portafolio Profesional',
  siteDescription:
    'Diego Alonso Olivera - Ingeniero de Software especializado en desarrollo Fullstack (.NET, Angular, React, Python), arquitectura limpia e inteligencia artificial.',
  email: 'diegoalonso-olivera@hotmail.com',
  phone: '+51 996999489',
  linkedin: 'linkedin.com/in/diegoalonsoolivera',
  github: 'github.com/DiegoAlonso1',
  formspreeAction: 'https://formspree.io/f/xzzzoqwp',
};

export const skillFilters: { label: string; value: SkillCategory }[] = [
  { label: 'Todo', value: 'all' },
  { label: 'Frontend', value: 'Frontend' },
  { label: 'Backend', value: 'Backend' },
  { label: 'Base de datos', value: 'Base de datos' },
  { label: 'Cloud', value: 'Cloud' },
  { label: 'IA & Agentes', value: 'IA & Agentes' },
  { label: 'Arquitectura', value: 'Arquitectura' },
  { label: 'Móvil', value: 'Móvil' },
];

export const defaultSkillFilter: SkillCategory = 'Backend';

export const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'Frontend', icon: '/icons/react.svg', alt: 'Logo de React' },
  { name: 'Astro', category: 'Frontend', icon: '/icons/astro.svg', alt: 'Logo de Astro' },
  { name: 'Tailwind', category: 'Frontend', icon: '/icons/tailwind.svg', alt: 'Logo de Tailwind' },
  { name: 'Next.js', category: 'Frontend', icon: '/icons/nextjs.svg', alt: 'Logo de Next.js' },
  { name: 'Vue', category: 'Frontend', icon: '/icons/vuejs.svg', alt: 'Logo de Vue' },
  { name: 'Angular', category: 'Frontend', icon: '/icons/angular.svg', alt: 'Logo de Angular' },
  { name: 'TypeScript', category: 'Frontend', icon: '/icons/typescript.svg', alt: 'Logo de TypeScript' },
  { name: 'PowerApps', category: 'Frontend', icon: '/icons/powerapps.svg', alt: 'Logo de PowerApps' },
  // Backend
  { name: '.NET', category: 'Backend', icon: '/icons/net.svg', alt: 'Logo de .NET' },
  { name: 'Node.js', category: 'Backend', icon: '/icons/nodejs.svg', alt: 'Logo de Node.js' },
  { name: 'Fastify', category: 'Backend', icon: '/icons/fastify.svg', alt: 'Logo de Fastify' },
  { name: 'Spring Boot', category: 'Backend', icon: '/icons/springboot.svg', alt: 'Logo de Spring Boot' },
  { name: 'Express.js', category: 'Backend', icon: '/icons/expressjs.webp', alt: 'Logo de Express.js' },
  { name: 'Flask', category: 'Backend', icon: '/icons/flask.svg', alt: 'Logo de Flask' },
  { name: 'FastAPI', category: 'Backend', icon: '/icons/fastapi.svg', alt: 'Logo de FastAPI' },
  { name: 'Django', category: 'Backend', icon: '/icons/django.svg', alt: 'Logo de Django' },
  { name: 'Nest.js', category: 'Backend', icon: '/icons/nestjs.svg', alt: 'Logo de Nest.js' },
  // Base de datos
  { name: 'SQL Server', category: 'Base de datos', icon: '/icons/sqlserver.svg', alt: 'Logo de SQL Server' },
  { name: 'MySQL', category: 'Base de datos', icon: '/icons/mysql.svg', alt: 'Logo de MySQL' },
  { name: 'PostgreSQL', category: 'Base de datos', icon: '/icons/postgresql.svg', alt: 'Logo de PostgreSQL' },
  { name: 'SQLite', category: 'Base de datos', icon: '/icons/sqlite.svg', alt: 'Logo de SQLite' },
  { name: 'Cloudflare D1', category: 'Base de datos', icon: '/icons/cloudflare.svg', alt: 'Logo de Cloudflare D1' },
  {
    name: 'Firebase Realtime Database',
    category: 'Base de datos',
    icon: '/icons/firebaserealtimedatabase.svg',
    alt: 'Logo de Firebase Realtime Database',
  },
  { name: 'MongoDB', category: 'Base de datos', icon: '/icons/mongodb.svg', alt: 'Logo de MongoDB' },
  // Cloud & DevOps
  { name: 'Azure', category: 'Cloud', icon: '/icons/azure.svg', alt: 'Logo de Azure' },
  { name: 'Cloudflare', category: 'Cloud', icon: '/icons/cloudflare.svg', alt: 'Logo de Cloudflare' },
  { name: 'Docker', category: 'Cloud', icon: '/icons/docker.svg', alt: 'Logo de Docker' },
  { name: 'Oracle Cloud', category: 'Cloud', icon: '/icons/oraclecloud.svg', alt: 'Logo de Oracle Cloud' },
  { name: 'Firebase', category: 'Cloud', icon: '/icons/firebase.svg', alt: 'Logo de Firebase' },
  { name: 'Vercel', category: 'Cloud', icon: '/icons/vercel.svg', alt: 'Logo de Vercel' },
  // IA & Agentes
  { name: 'OpenAI API', category: 'IA & Agentes', icon: '/icons/openai.svg', alt: 'Logo de OpenAI API' },
  { name: 'MCP', category: 'IA & Agentes', icon: '/icons/mcp.svg', alt: 'Logo de Model Context Protocol' },
  { name: 'Prompt Engineering', category: 'IA & Agentes', icon: '/icons/prompt.svg', alt: 'Ícono de Prompt Engineering' },
  // Arquitectura
  { name: 'CQRS', category: 'Arquitectura', icon: '/icons/cqrs.svg', alt: 'Ícono de CQRS' },
  {
    name: 'Domain Driven Design',
    category: 'Arquitectura',
    icon: '/icons/domaindrivendesign.svg',
    alt: 'Logo de Domain Driven Design',
  },
  {
    name: 'Clean architecture',
    category: 'Arquitectura',
    icon: '/icons/cleanarchitecture.webp',
    alt: 'Logo de Clean architecture',
  },
  {
    name: 'Arquitectura hexagonal',
    category: 'Arquitectura',
    icon: '/icons/arquitecturahexagonal.webp',
    alt: 'Logo de Arquitectura hexagonal',
  },
  {
    name: 'Patrones de diseño',
    category: 'Arquitectura',
    icon: '/icons/designpatterns.svg',
    alt: 'Logo de Patrones de diseño',
  },
  // Móvil & Escritorio
  { name: 'Kotlin / Compose', category: 'Móvil', icon: '/icons/kotlin.svg', alt: 'Logo de Kotlin' },
  { name: 'React Native', category: 'Móvil', icon: '/icons/react.svg', alt: 'Logo de React Native' },
  { name: 'Flutter', category: 'Móvil', icon: '/icons/flutter.svg', alt: 'Logo de Flutter' },
  { name: 'Tauri 2', category: 'Móvil', icon: '/icons/tauri.svg', alt: 'Logo de Tauri 2' },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'Desarrollador Full Stack & Automatización con IA',
    company: 'Proyectos Independientes (Freelance)',
    period: 'Julio 2026 - Actualidad',
    location: 'Remoto · Lima, Perú',
    description:
      'Entrevistas con clientes para levantar requisitos y diseñar soluciones web a medida. Desarrollo y despliegue de sitios en Vercel (pruebas) y Cloudflare Pages/Workers con base de datos D1 (producción). Implementación de automatizaciones con IA para agendamiento de reuniones, flujos de correo con Sender y orquestación de agentes (Agents Runner) con integración a Notion y WhatsApp Business, además de SEO técnico/GEO, GA4 y Google Tag Manager.',
    tags: ['Cloudflare Workers', 'D1', 'Vercel', 'IA & Agentes', 'SEO / GA4'],
  },
  {
    role: 'Software Engineer',
    company: 'Inventiva Insurtech Solutions',
    period: 'Agosto 2025 - Junio 2026',
    location: 'Híbrido · Lima, Perú',
    description:
      'Desarrollo y mantenimiento de aplicaciones web y servicios backend en el sector insurtech con C#, .NET Framework 4.8, Angular y SQL Server. Implementación de APIs y lógica de negocio aplicando el patrón CQRS y procedimientos almacenados para consulta, inserción, actualización y validación de datos. Colaboración continua con equipos de TI y QA durante pruebas y refinamiento, y fortalecimiento de prácticas de seguridad corporativa.',
    tags: ['C#', '.NET Framework 4.8', 'Angular', 'SQL Server', 'CQRS'],
  },
  {
    role: 'Desarrollador fullstack freelancer',
    company: 'Vitalvet',
    period: 'Julio 2025 - Agosto 2025',
    location: 'Remoto · Lima, Perú',
    description:
      'Participé en todo el ciclo de desarrollo: desde el levantamiento de requisitos y diseño de mockups hasta la implementación fullstack con Astro 5 (SSR y Clean Architecture) y Firebase. El desarrollo se realizó de forma iterativa junto al cliente para asegurar una herramienta útil y adaptada a su flujo de trabajo.',
    tags: ['Astro 5', 'SSR', 'Clean Architecture', 'Firebase'],
  },
  {
    role: 'Practicante de Desarrollo de Software Back End',
    company: 'Santillana Perú',
    period: 'Noviembre 2022 - Junio 2025',
    location: 'Lima, Perú',
    description:
      'Me desempeñé en el área de Tecnologías Educativas diseñando y manteniendo APIs REST con C#, ASP.NET, SQL Server y Azure (App Service, Blob Storage). Lideré el Portal de Créditos y Cobranzas (.NET 7, Vue.js y Python), logrando una reducción del 80 % en carga operativa de facturación. Automaticé la generación de códigos en Santillana Digital con Python (-50 % en tiempos de atención) y apliqué Arquitectura Hexagonal, DDD y patrones de diseño.',
    tags: ['.NET 7', 'Vue.js', 'Python', 'SQL Server', 'Azure'],
  },
];

export const projects: ProjectItem[] = [
  {
    title: 'Agents Runner',
    period: '2026',
    description:
      'Orquestador multiplataforma de agentes de IA (Web, Android y Windows) desplegado en VPS Ubuntu (Oracle Cloud) + Docker sobre red mesh privada Tailscale, con motor de jobs durables en SQLite, voz local en tiempo real y servidor MCP.',
    image: agentsRunnerImg,
    detailsSummary:
      'Plataforma propia en producción privada diseñada como un «arnés de arneses» para ejecutar flujos durables de agentes de IA, interactuar por voz manos libres y automatizar tareas personales y de prospección freelance.',
    highlights: [
      {
        label: 'Motor de jobs y flujos durables',
        detail:
          'Bitácora paso a paso en SQLite, reanudación tras reinicios, programación cron en lenguaje natural (español), subflujos y guardas con fallback.',
      },
      {
        label: 'Ecosistema multiplataforma',
        detail:
          'Web mobile-first en React 19 + Vite, app Android nativa en Kotlin / Jetpack Compose (burbuja y notificaciones accionables) y cliente Windows 11 con Tauri 2.',
      },
      {
        label: 'Voz bidireccional local',
        detail:
          'Síntesis de voz en el VPS con Supertonic sobre ONNX Runtime, palabra de activación, detección de fin de turno e interrupción por voz.',
      },
      {
        label: 'MCP, sandboxing y seguridad',
        detail:
          'Servidor Model Context Protocol sobre HTTP, lógica dinámica aislada en QuickJS/WebAssembly (WASM) y red Zero-Trust con Tailscale/WireGuard + firewall ufw.',
      },
      {
        label: 'Orquestación e integraciones',
        detail:
          'Balanceo por reglas horarias, monitoreo de cuotas sobre múltiples CLIs de IA, integración con Notion, WhatsApp Business y suites de pruebas con Vitest y Playwright.',
      },
    ],
    stackNote:
      'TypeScript · Node.js 24 · Fastify · WebSockets · SQLite · MCP · QuickJS/WASM · ONNX Runtime · React 19 · Kotlin/Compose · Tauri 2 · Docker · Oracle Cloud · Tailscale',
    techs: [
      { name: 'TypeScript', icon: '/icons/typescript.svg' },
      { name: 'Node.js', icon: '/icons/nodejs.svg' },
      { name: 'Docker', icon: '/icons/docker.svg' },
      { name: 'SQLite', icon: '/icons/sqlite.svg' },
      { name: 'MCP', icon: '/icons/mcp.svg' },
      { name: 'Kotlin', icon: '/icons/kotlin.svg' },
    ],
  },
  {
    title: 'Vitalvet',
    period: '2025',
    description:
      'App web para veterinaria Vitalvet que permite gestionar mascotas, dueños, historias clínicas, citas y eventos con Astro 5 (SSR, Clean Architecture) y Firebase serverless.',
    image: vitalvetImg,
    youtubeUrl: 'https://youtu.be/2IfxwNjZqoQ',
    githubUrl: 'https://github.com/ChocolateStudios/vitalvet_webapp',
    techs: [
      { name: 'Astro 5', icon: '/icons/astro.svg' },
      { name: 'Firebase', icon: '/icons/firebase.svg' },
      { name: 'Firebase Realtime DB', icon: '/icons/firebaserealtimedatabase.svg' },
    ],
  },
  {
    title: 'LegalAI',
    period: '2023 - 2024',
    description:
      'Asistente legal con IA que ayuda a entender términos jurídicos e identifica cláusulas abusivas en contratos peruanos con 95 % de precisión (FastAPI, DDD, CQRS, OpenAI y React).',
    image: legalAiImg,
    youtubeUrl: 'https://youtu.be/X5ZdKetK_A0',
    githubUrl: 'https://github.com/orgs/PRY20232069/repositories',
    techs: [
      { name: 'React', icon: '/icons/react.svg' },
      { name: 'FastAPI', icon: '/icons/fastapi.svg' },
      { name: 'OpenAI API', icon: '/icons/openai.svg' },
      { name: 'Azure', icon: '/icons/azure.svg' },
    ],
  },
  {
    title: 'PeruStars',
    period: '2021 - 2023',
    description:
      'Plataforma web y móvil para descubrir y apoyar a artistas peruanos, desarrollada en equipo con arquitectura hexagonal en ASP.NET, Spring Boot, Vue.js, Angular y Flutter.',
    image: peruStarsImg,
    youtubeUrl: 'https://youtu.be/5QOtUDUO1KQ',
    githubUrl: 'https://github.com/orgs/SoftTeam-Emergentes/repositories',
    techs: [
      { name: 'Vue.js', icon: '/icons/vuejs.svg' },
      { name: 'Angular.js', icon: '/icons/angular.svg' },
      { name: '.NET', icon: '/icons/net.svg' },
      { name: 'Spring Boot', icon: '/icons/springboot.svg' },
      { name: 'Azure', icon: '/icons/azure.svg' },
      { name: 'Firebase', icon: '/icons/firebase.svg' },
    ],
  },
];

export const education = {
  institution: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
  location: 'Lima, Perú',
  degree: 'Ingeniero de Software (Titulado)',
  period: '2019 – 2024 · Titulado ago. 2026',
  details: 'Bachiller en Ingeniería de Software (jul. 2024) · Quinto Superior (Top 20 % de la promoción).',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2 — Intermedio Alto' },
  ],
};

export const certifications: CertificationItem[] = [
  {
    title: 'Fundamentos de SEO: Posicionamiento en buscadores',
    issuer: 'Platzi',
    date: 'Dic. 2026',
    url: 'https://platzi.com/p/el_diegoalonso/curso/7099-course/diploma/detalle/',
  },
  {
    title: 'Introducción a la Inteligencia Artificial',
    issuer: 'Platzi',
    date: 'Jul. 2026',
    url: 'https://platzi.com/p/el_diegoalonso/curso/13834-course/diploma/detalle/',
  },
  {
    title: 'FastAPI',
    issuer: 'Platzi',
    date: 'Ene. 2026',
    url: 'https://platzi.com/p/el_diegoalonso/curso/11190-course/diploma/detalle/',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Platzi',
    date: 'Dic. 2025',
    url: 'https://platzi.com/p/el_diegoalonso/curso/12323-course/diploma/detalle/',
  },
  {
    title: 'Programa integral de oratoria y habilidades persuasivas',
    issuer: 'Nueva Acrópolis Perú',
    date: 'Sept. 2025',
  },
  {
    title: 'Launching into Machine Learning',
    issuer: 'Google Cloud / Coursera',
    date: 'Oct. 2023',
    url: 'https://coursera.org/verify/C3NYBYLRYJ3T',
  },
  {
    title: 'Python for Everybody',
    issuer: 'University of Michigan / Coursera',
    date: 'Oct. 2022',
    url: 'https://coursera.org/verify/specialization/8CUV2RUAAT5D',
  },
  {
    title: 'Blockchain Platforms',
    issuer: 'University at Buffalo / Coursera',
    date: 'Jun. 2023',
    url: 'https://coursera.org/verify/EGXTCGUDZRCV',
  },
];

export const navLinks = [
  { text: 'Inicio', href: '/#summary' },
  { text: 'Habilidades', href: '/#skills' },
  { text: 'Experiencia', href: '/#experience' },
  { text: 'Proyectos', href: '/#projects' },
  { text: 'Formación', href: '/#education' },
  { text: 'Contacto', href: '/#contact' },
];
