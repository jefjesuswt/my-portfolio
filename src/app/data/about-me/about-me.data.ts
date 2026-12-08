export interface Experience {
  role: string;
  company: string;
  location: string;
  date: string;
  achievements: string[];
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  date: string;
  details: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface CvContent {
  heading_summary: string;
  heading_experience: string;
  heading_education: string;
  heading_skills: string;
  heading_certifications: string;

  summary: string;
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  certifications: string[];
}

const esData: CvContent = {
  heading_summary: 'perfil',
  heading_experience: 'experiencia',
  heading_education: 'educación',
  heading_skills: 'habilidades',
  heading_certifications: 'certificaciones',

  summary:
    'Ingeniero de Sistemas (graduado en 2026) con más de un año de experiencia profesional en iGemas, C.A., desarrollando, refactorizando y manteniendo productos web empresariales. Base sólida en el ciclo de vida del desarrollo de software y gestión de bases de datos.',

  experience: [
    {
      role: 'Desarrollador de Software',
      company: 'iGemas, C.A.',
      location: 'Barcelona, Anzoátegui',
      date: 'Feb 2026 - Actualidad',
      achievements: [
        'Desarrollé de principio a fin el producto gPay con C#, ASP.NET Core y Entity Framework Core, y soy responsable de su mantenimiento, incorporando nuevas funcionalidades, corrigiendo errores y dando soporte en producción.',
        'Lideré la refactorización del producto gInm (.NET) para mejorar la calidad del código, su mantenibilidad y escalabilidad, y me encargo de su mantenimiento y evolución continua.',
      ],
    },
    {
      role: 'Pasante',
      company: 'iGemas, C.A.',
      location: 'Barcelona, Anzoátegui',
      date: 'Nov 2025 - Ene 2026',
      achievements: [
        'Desarrollé el portal web corporativo de iGemas (igemas.com), un frontend de alto rendimiento para 5 sistemas web empresariales (gCon, gAdm, gHub, gBox, gInm) con Angular 20 y Tailwind CSS, implementando SSR y Lazy Loading para optimizar la velocidad y el SEO.',
        'Automaticé los flujos de despliegue y configuración con pipelines de CI/CD en Netlify y Bun, reemplazando procesos manuales con ciclos de lanzamiento optimizados y scripts de entorno Node.js.',
        'Gestioné entornos de desarrollo y producción en Linux, con herramientas CLI y una arquitectura basada en componentes para asegurar reutilización de código y escalabilidad.',
      ],
    },
  ],

  education: [
    {
      institution: 'Instituto Universitario Politécnico "Santiago Mariño"',
      degree: 'Ingeniería de Sistemas',
      location: 'Barcelona, Anzoátegui',
      date: 'Graduado en 2026',
      details: 'Materias relevantes: Economía, Programación, Estructuras de Datos, Optimización de Sistemas.',
    },
  ],

  skills: [
    { title: 'Lenguajes', items: ['C#', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Go', 'Kotlin'] },
    {
      title: 'Backend (.NET)',
      items: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'LINQ', 'Inyección de Dependencias', 'SQL Server'],
    },
    { title: 'Backend (Node.js)', items: ['NestJS', 'Node.js'] },
    {
      title: 'Frontend',
      items: ['Angular 20+', 'Angular SSR', 'RxJS', 'Tailwind CSS', 'PostCSS', 'HTML5', 'CSS3'],
    },
    { title: 'Herramientas', items: ['Visual Studio', 'NuGet', 'Bun', 'Git', 'GitHub', 'Netlify'] },
    { title: 'DevOps', items: ['Linux CLI', 'CI/CD', 'Podman', 'Configuración de entornos'] },
  ],

  certifications: [
    'EF SET English Certificate (B2 Upper Intermediate) · 2025',
    'Angular: De Cero a Experto · DevTalles · 2025',
    'Node.js: De Cero a Experto · DevTalles · 2025',
  ],
};

const enData: CvContent = {
  heading_summary: 'summary',
  heading_experience: 'experience',
  heading_education: 'education',
  heading_skills: 'skills',
  heading_certifications: 'certifications',

  summary:
    'Systems Engineer (graduated 2026) with over one year of professional experience at iGemas, C.A., developing, refactoring and maintaining enterprise web products. Strong foundation in the software development lifecycle and database management.',

  experience: [
    {
      role: 'Software Developer',
      company: 'iGemas, C.A.',
      location: 'Barcelona, Anzoátegui',
      date: 'Feb 2026 - Present',
      achievements: [
        'Developed the gPay product end to end with C#, ASP.NET Core and Entity Framework Core, and remain responsible for its maintenance, delivering new features, bug fixes and production support.',
        'Led the refactoring of the gInm product (.NET) to improve code quality, maintainability and scalability, and handle its ongoing maintenance and evolution.',
      ],
    },
    {
      role: 'Intern',
      company: 'iGemas, C.A.',
      location: 'Barcelona, Anzoátegui',
      date: 'Nov 2025 - Jan 2026',
      achievements: [
        'Developed the iGemas corporate web portal (igemas.com), a high-performance frontend for 5 enterprise web systems (gCon, gAdm, gHub, gBox, gInm) using Angular 20 and Tailwind CSS, with SSR and Lazy Loading to optimize speed and SEO.',
        'Automated deployment and configuration workflows with CI/CD pipelines on Netlify and Bun, replacing manual processes with streamlined release cycles and Node.js environment scripts.',
        'Managed development and production environments on Linux, using CLI tools and a component-based architecture to ensure code reusability and scalability.',
      ],
    },
  ],

  education: [
    {
      institution: 'Instituto Universitario Politécnico "Santiago Mariño"',
      degree: 'Systems Engineering',
      location: 'Barcelona, Anzoátegui',
      date: 'Graduated 2026',
      details: 'Relevant coursework: Economics, Programming, Data Structures, System Optimization.',
    },
  ],

  skills: [
    { title: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Go', 'Kotlin'] },
    {
      title: 'Backend (.NET)',
      items: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'LINQ', 'Dependency Injection', 'SQL Server'],
    },
    { title: 'Backend (Node.js)', items: ['NestJS', 'Node.js'] },
    {
      title: 'Frontend',
      items: ['Angular 20+', 'Angular SSR', 'RxJS', 'Tailwind CSS', 'PostCSS', 'HTML5', 'CSS3'],
    },
    { title: 'Tools', items: ['Visual Studio', 'NuGet', 'Bun', 'Git', 'GitHub', 'Netlify'] },
    { title: 'DevOps', items: ['Linux CLI', 'CI/CD', 'Podman', 'Environment configuration'] },
  ],

  certifications: [
    'EF SET English Certificate (B2 Upper Intermediate) · 2025',
    'Angular: De Cero a Experto · DevTalles · 2025',
    'Node.js: De Cero a Experto · DevTalles · 2025',
  ],
};

export const aboutMeData = {
  es: esData,
  en: enData,
};
