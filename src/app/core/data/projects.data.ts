export interface LocalizedText {
  readonly es: string;
  readonly en: string;
}

export interface ProjectCopy {
  readonly problem: string;
  readonly solution: string;
}

export interface ProjectImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: LocalizedText;
}

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly summary: LocalizedText;
  readonly description: { readonly es: ProjectCopy; readonly en: ProjectCopy };
  readonly role: LocalizedText;
  readonly stack: readonly string[];
  readonly images: readonly ProjectImage[];
  readonly demoUrl?: string;
  readonly repoUrl?: string;
  readonly featured: boolean;
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'omnira',
    title: 'Omnira',
    summary: {
      es: 'Inventario automático para que una mype controle su stock.',
      en: 'Automatic inventory so a small business can track its stock.',
    },
    description: {
      es: {
        problem: 'Una mype pierde el control del stock cuando el inventario se lleva a mano.',
        solution:
          'Omnira propone una interfaz web y una API que consultan el stock. La arquitectura del taller usa React, Spring Boot, MySQL y Python.',
      },
      en: {
        problem: 'A small business loses track of stock when inventory is kept by hand.',
        solution:
          'Omnira proposes a web interface and an API that query the stock. The workshop architecture uses React, Spring Boot, MySQL, and Python.',
      },
    },
    role: {
      es: 'Integrante del equipo en el Taller de Innovación Tecnológica.',
      en: 'Team member in the Technology Innovation Workshop.',
    },
    stack: ['React', 'JavaScript', 'Spring Boot', 'Java', 'MySQL', 'Python', 'Firebase'],
    // TODO: capturas WebP 16:10. Ejemplo:
    // { src: '/images/omnira.webp', width: 1600, height: 1000, alt: { es: '...', en: '...' } }
    images: [
      {
        src: '/images/omnira.webp',
        width: 1912,
        height: 914,
        alt: {
          es: 'Captura de la interfaz web de Omnira.',
          en: 'Screenshot of the Omnira web interface.',
        },
      },
    ],
    // TODO: demoUrl: 'https://...',
    // TODO: repoUrl: 'https://...',
    featured: true,
  },
  {
    slug: 'criptosuite',
    title: 'CriptoSuite',
    summary: {
      es: 'TODO: resumen de CriptoSuite en una o dos líneas.',
      en: 'TODO: CriptoSuite summary in one or two lines.',
    },
    description: {
      es: {
        problem: 'TODO: problema que resuelve CriptoSuite.',
        solution: 'TODO: solución que aporta CriptoSuite.',
      },
      en: {
        problem: 'TODO: problem CriptoSuite solves.',
        solution: 'TODO: solution CriptoSuite provides.',
      },
    },
    role: {
      es: 'TODO: rol en CriptoSuite.',
      en: 'TODO: role on CriptoSuite.',
    },
    stack: ['TODO'],
    // TODO: capturas WebP 16:10. Ejemplo:
    // { src: '/images/criptosuite.webp', width: 1600, height: 1000, alt: { es: '...', en: '...' } }
    images: [
      {
        src: '/images/criptosuite.webp',
        width: 1912,
        height: 914,
        alt: {
          es: 'Captura de la interfaz web de CriptoSuite.',
          en: 'Screenshot of the CriptoSuite web interface.',
        },
      },
    ],
    // TODO: demoUrl: 'https://...',
    // TODO: repoUrl: 'https://...',
    featured: true,
  },
  
];
