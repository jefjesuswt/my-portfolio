export type Lang = 'es' | 'en';
type T<V = string> = Record<Lang, V>;

export interface Project {
  id: string;
  name: string;
  role?: T;
  description: T;
  features?: T<string[]>;
  tech: string[];
  repoUrl?: string;
  /** Página pública del producto o demo en vivo. */
  url?: string;
  isPrivate?: boolean;
  stars?: number;
}

export const workProjects: Project[] = [
  {
    id: 'gpay',
    name: 'gPay',
    role: { es: 'iGemas · desarrollo y mantenimiento', en: 'iGemas · built and maintained' },
    description: {
      es: 'Convierte el WhatsApp de un restaurante en un punto de venta: catálogo interactivo, cobros C2P automatizados y panel en tiempo real.',
      en: "Turns a restaurant's WhatsApp into a point of sale: interactive catalog, automated C2P payments and a real-time dashboard.",
    },
    features: {
      es: [
        'Desarrollado de principio a fin; hoy soy responsable de su mantenimiento.',
        'Nuevas funcionalidades, corrección de errores y soporte en producción.',
      ],
      en: [
        'Built end to end; I am now responsible for its maintenance.',
        'New features, bug fixes and production support.',
      ],
    },
    tech: ['C#', 'ASP.NET Core', 'Entity Framework Core'],
    url: 'https://igemas.com/productos/gPay',
    isPrivate: true,
  },
  {
    id: 'ginm',
    name: 'gInm',
    role: { es: 'iGemas · refactorización y mantenimiento', en: 'iGemas · refactor and maintenance' },
    description: {
      es: 'Gestión inmobiliaria: automatiza cobranzas, gestiona contratos y da transparencia a los propietarios desde cualquier dispositivo.',
      en: 'Property management: automates collections, manages contracts and gives owners full transparency from any device.',
    },
    features: {
      es: [
        'Lideré la refactorización para mejorar calidad de código, mantenibilidad y escalabilidad.',
        'Mantenimiento y evolución continua del producto.',
      ],
      en: [
        'Led the refactor to improve code quality, maintainability and scalability.',
        'Ongoing maintenance and evolution of the product.',
      ],
    },
    tech: ['C#', '.NET', 'Entity Framework Core'],
    url: 'https://igemas.com/productos/gInm',
    isPrivate: true,
  },
  {
    id: 'igemas-portal',
    name: 'igemas.com',
    role: { es: 'iGemas · portal corporativo', en: 'iGemas · corporate portal' },
    description: {
      es: 'Portal web de iGemas: landing principal y páginas de producto para sus 5 sistemas (gCon, gAdm, gHub, gBox, gInm).',
      en: "iGemas web portal: main landing and product pages for its 5 systems (gCon, gAdm, gHub, gBox, gInm).",
    },
    features: {
      es: [
        'SSR y Lazy Loading para velocidad y SEO.',
        'Reseñas reales de Trustpilot y estado de los sistemas vía UptimeRobot.',
        'CI/CD con Netlify y Bun.',
      ],
      en: [
        'SSR and Lazy Loading for speed and SEO.',
        'Real Trustpilot reviews and system status via UptimeRobot.',
        'CI/CD with Netlify and Bun.',
      ],
    },
    tech: ['Angular', 'SSR', 'Tailwind CSS', 'Netlify'],
    url: 'https://igemas.com',
    isPrivate: true,
  },
  {
    id: 'dicasa',
    name: 'Dicasa',
    description: {
      es: 'App web inmobiliaria con galería, filtros, autenticación, citas y gestión (CRUD) de propiedades.',
      en: 'Real estate web app with gallery, filters, authentication, appointments and property management (CRUD).',
    },
    features: {
      es: [
        'SSR para SEO.',
        'Autenticación y control de acceso por roles (RBAC).',
        'Multimedia en almacenamiento en la nube (Cloudflare R2).',
      ],
      en: [
        'SSR for SEO.',
        'Authentication and role-based access control (RBAC).',
        'Media on cloud storage (Cloudflare R2).',
      ],
    },
    tech: ['Angular', 'SSR', 'NestJS', 'Redis', 'Cloudflare R2'],
    url: 'https://dicasagroup.com/',
    isPrivate: true,
  },
];

export const openSourceProjects: Project[] = [
  {
    id: 'walroos',
    name: 'walroos',
    description: {
      es: 'Plataforma devops ligera y sin root para devs indie: workspaces remotos y deploys con Podman sobre Tailscale, sin abrir puertos.',
      en: 'Lightweight, rootless devops platform for indie developers: remote workspaces and deploys on Podman over Tailscale, no open ports.',
    },
    features: {
      es: [
        'Un solo binario en Go con UI web, API y servidor MCP.',
        'Workspaces desde un devcontainer.json, accesibles por SSH.',
        'Deploys tipo Vercel: Dockerfile o sitio estático, con dominio y TLS.',
        'App de escritorio nativa en Rust + GPUI (walroos-desktop).',
      ],
      en: [
        'A single Go binary with web UI, API and MCP server.',
        'Workspaces from a devcontainer.json, reachable over SSH.',
        'Vercel-style deploys: Dockerfile or static site, with domain and TLS.',
        'Native desktop app in Rust + GPUI (walroos-desktop).',
      ],
    },
    tech: ['Go', 'Podman', 'Tailscale', 'Rust'],
    repoUrl: 'https://github.com/jefjesuswt/walroos',
  },
  {
    id: 'potion',
    name: 'potion',
    description: {
      es: 'Hub local y app (Android + Linux) para trabajar con un equipo de agentes de Claude Code, coordinados con un kanban.',
      en: 'Local hub and app (Android + Linux) for working with a team of Claude Code agents, coordinated through a kanban.',
    },
    features: {
      es: [
        'Cada agente con identidad, memoria y varias sesiones.',
        'Permisos con botones y verificación con evidencia.',
        'Hub en Bun + Agent SDK; app en Kotlin Multiplatform.',
      ],
      en: [
        'Each agent has its own identity, memory and sessions.',
        'Button-based permissions and evidence-backed verification.',
        'Hub on Bun + Agent SDK; app in Kotlin Multiplatform.',
      ],
    },
    tech: ['Kotlin Multiplatform', 'Compose', 'TypeScript', 'Bun'],
    repoUrl: 'https://github.com/jefjesuswt/potion',
  },
  {
    id: 'nimbo',
    name: 'nimbo',
    description: {
      es: 'Tus archivos, música y fotos en tus Mensajes guardados de Telegram, con carpetas reales, reproductor y visor.',
      en: 'Your files, music and photos in your own Telegram Saved Messages, with real folders, a music player and a photo viewer.',
    },
    features: {
      es: ['Funciona offline con un índice local.', 'Carpetas compatibles con la app oficial de Telegram.'],
      en: ['Works offline with a local index.', 'Folders that also make sense in the official Telegram app.'],
    },
    tech: ['Kotlin', 'Android', 'Material 3'],
    repoUrl: 'https://github.com/jefjesuswt/nimbo',
    stars: 5,
  },
  {
    id: 'yasui',
    name: 'yasui',
    description: {
      es: 'Agente personal de Android que caza ofertas en eBay: describes lo que quieres, busca, puntúa cada anuncio del 1 al 10 y te muestra los mejores.',
      en: 'Personal Android agent that hunts eBay deals: describe what you want, it searches, scores every listing from 1 to 10 and shows the best.',
    },
    features: {
      es: ['Sin backend: todo corre en el teléfono.', 'Claves de API cifradas en el dispositivo.'],
      en: ['No backend: everything runs on the phone.', 'API keys stored encrypted on the device.'],
    },
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    repoUrl: 'https://github.com/jefjesuswt/yasui',
  },
];
