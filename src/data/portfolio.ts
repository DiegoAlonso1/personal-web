import type { ImageMetadata } from 'astro';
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
  | 'Arquitectura'
  | 'Móvil';

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ProjectTech {
  name: string;
  icon: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  image: ImageMetadata;
  youtubeUrl: string;
  githubUrl: string;
  techs: ProjectTech[];
}

export const siteProfile = {
  name: 'Diego Alonso Olivera',
  role: 'Bachiller en Ingeniería de Software',
  summary:
    'Apasionado por crear soluciones digitales que realmente mejoren la vida de las personas. Desarrollador fullstack con experiencia en proyectos corporativos y freelance. Exploro constantemente cómo la inteligencia artificial puede integrarse en el desarrollo para construir herramientas más inteligentes y centradas en el usuario.',
  siteTitle: 'Diego Alonso Olivera - Portafolio Profesional',
  siteDescription: 'Diego Alonso Olivera - Portafolio Profesional.',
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
  { name: 'PowerApps', category: 'Frontend', icon: '/icons/powerapps.svg', alt: 'Logo de PowerApps' },
  // Backend
  { name: '.NET', category: 'Backend', icon: '/icons/net.svg', alt: 'Logo de .NET' },
  { name: 'Spring Boot', category: 'Backend', icon: '/icons/springboot.svg', alt: 'Logo de Spring Boot' },
  { name: 'Express.js', category: 'Backend', icon: '/icons/expressjs.webp', alt: 'Logo de Express.js' },
  { name: 'Flask', category: 'Backend', icon: '/icons/flask.svg', alt: 'Logo de Flask' },
  { name: 'FastAPI', category: 'Backend', icon: '/icons/fastapi.svg', alt: 'Logo de FastAPI' },
  { name: 'Django', category: 'Backend', icon: '/icons/django.svg', alt: 'Logo de Django' },
  { name: 'Nest.js', category: 'Backend', icon: '/icons/nestjs.svg', alt: 'Logo de Nest.js' },
  // Base de datos
  { name: 'MySQL', category: 'Base de datos', icon: '/icons/mysql.svg', alt: 'Logo de MySQL' },
  { name: 'SQL Server', category: 'Base de datos', icon: '/icons/sqlserver.svg', alt: 'Logo de SQL Server' },
  { name: 'PostgreSQL', category: 'Base de datos', icon: '/icons/postgresql.svg', alt: 'Logo de PostgreSQL' },
  {
    name: 'Firebase Realtime Database',
    category: 'Base de datos',
    icon: '/icons/firebaserealtimedatabase.svg',
    alt: 'Logo de Firebase Realtime Database',
  },
  { name: 'MongoDB', category: 'Base de datos', icon: '/icons/mongodb.svg', alt: 'Logo de MongoDB' },
  // Cloud
  { name: 'Azure', category: 'Cloud', icon: '/icons/azure.svg', alt: 'Logo de Azure' },
  { name: 'Firebase', category: 'Cloud', icon: '/icons/firebase.svg', alt: 'Logo de Firebase' },
  // Arquitectura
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
  // Móvil
  { name: 'React Native', category: 'Móvil', icon: '/icons/react.svg', alt: 'Logo de React Native' },
  { name: 'Flutter', category: 'Móvil', icon: '/icons/flutter.svg', alt: 'Logo de Flutter' },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'Desarrollador fullstack freelancer',
    company: 'Vitalvet',
    period: 'Julio 2025 - Agosto 2025',
    description:
      'Participé en todo el ciclo de desarrollo: desde el levantamiento de requisitos y diseño de mockups hasta la implementación fullstack con Astro 5 y Firebase. El desarrollo se realizó de forma iterativa junto al cliente para asegurar una herramienta útil y adaptada a su flujo de trabajo.',
  },
  {
    role: 'Practicante desarrollador backend',
    company: 'Santillana',
    period: 'Noviembre 2022 - Junio 2025',
    description:
      'Me desempeñé en el área de Tecnologías Educativas. Diseñé y mantuve APIs REST con .NET y SQL\u202fServer y automaticé procesos críticos con Python, reduciendo tiempos de atención en un 50\u202f%. Lideré la creación de un portal interno con .NET\u202f7 y Vue.js que optimizó el flujo de facturación. Finalmente participé en reuniones de arquitectura, aportando a decisiones clave de escalabilidad y despliegue en Azure.',
  },
];

export const projects: ProjectItem[] = [
  {
    title: 'Vitalvet',
    description:
      'App para veterinaria Vitalvet que permite gestionar mascotas, dueños, historias clínicas, citas y eventos.',
    image: vitalvetImg,
    youtubeUrl: 'https://youtu.be/2IfxwNjZqoQ',
    githubUrl: 'https://github.com/ChocolateStudios/vitalvet_webapp',
    techs: [
      { name: 'Astro 5', icon: '/icons/astro.svg' },
      { name: 'Firebase', icon: '/icons/firebase.svg' },
    ],
  },
  {
    title: 'LegalAI',
    description:
      'Asistente legal con IA que ayuda a entender términos jurídicos e identifica cláusulas abusivas.',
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
    description:
      'Plataforma web para descubrir y apoyar a creadores peruanos, destacando talento local en distintas disciplinas.',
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

export const navLinks = [
  { text: 'Inicio', href: '/#summary' },
  { text: 'Habilidades', href: '/#skills' },
  { text: 'Experiencia', href: '/#experience' },
  { text: 'Proyectos', href: '/#projects' },
  { text: 'Contacto', href: '/#contact' },
];
