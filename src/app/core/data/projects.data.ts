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
      es: 'Sistema de gestión de proyectos, tareas y recursos para empresas.',
      en: 'Project management system for businesses.',
    },
    description: {
      es: {
        problem: 'Gestionar proyectos, tareas y recursos en sistemas separados dificulta mantener la información organizada y actualizada.',
        solution:
          'Omnira permite consultar y administrar proyectos, tareas y recursos. Incluye autenticación y protección de rutas.',
      },
      en: {
        problem: 'Managing projects, tasks and resources in separate systems makes it harder to keep information organized and up to date.',
        solution:
          'Omnira lets users view and manage projects, tasks and resources. It includes authentication and route protection.',
      },
    },
    role: {
      es: 'Desarrollo del sistema de gestión de proyectos, tareas y recursos.',
      en: 'Development of the project management system for projects, tasks and resources.',
    },
    stack: [
      'Angular 21',
      'TypeScript',
      'Tailwind CSS 4',
      'RxJS',
      'ApexCharts',
      'Lucide Angular',
      'SweetAlert2',
    ],
    images: [{
      src: '/images/omnira.webp',
      width: 1912,
      height: 914,
      alt: {
        es: 'Captura de la interfaz web de Omnira.',
        en: 'Screenshot of the Omnira web interface.',
      },
    },],
    demoUrl: 'https://ventas-frontend-angular.vercel.app',
    repoUrl: 'https://github.com/Luxzayk/ventas-frontend-angular',
    featured: true,
  },
  {
    slug: 'criptosuite',
    title: 'CriptoSuite',
    summary: {
      es: 'Explora cómo funcionan 15 cifrados clásicos mediante simulaciones interactivas.',
      en: 'Explore how 15 classic ciphers work through interactive simulations.',
    },
    description: {
      es: {
        problem: 'Aprender cifrados clásicos puede resultar abstracto cuando solo se explican con teoría.',
        solution:
          'CriptoSuite reúne 15 métodos de sustitución y transposición en una web interactiva con ejemplos y parámetros configurables, que funciona directamente en el navegador.',
      },
      en: {
        problem: 'Learning classic ciphers can feel abstract when they are explained only through theory.',
        solution:
          'CriptoSuite brings together 15 substitution and transposition methods in an interactive website with examples and configurable parameters, running directly in the browser.',
      },
    },
    role: {
      es: 'Desarrollo de una plataforma educativa interactiva sobre cifrados clásicos.',
      en: 'Development of an interactive educational platform about classic ciphers.',
    },
    stack: ['HTML5', 'CSS', 'JavaScript', 'Tailwind CSS'],
    images: [{
      src: '/images/criptosuite.webp',
      width: 1912,
      height: 914,
      alt: {
        es: 'Captura de la interfaz web de CriptoSuite.',
        en: 'Screenshot of the CriptoSuite web interface.',
      },
    },],
    demoUrl: 'https://classic-ciphers-ten.vercel.app',
    repoUrl: 'https://github.com/Luxzayk/classic_ciphers',
    featured: true,
  },
  {
    slug: 'entrenador-lunar-junior',
    title: 'Entrenador Lunar Junior',
    summary: {
      es: 'Juego educativo bilingüe donde niños de 7 a 12 años aprenden sobre clima espacial y decisiones en una base lunar.',
      en: 'A bilingual educational game where children aged 7–12 learn about space weather and decision-making at a lunar outpost.',
    },
    description: {
      es: {
        problem:
          'Hay pocos recursos interactivos sencillos que expliquen cómo el clima espacial puede afectar una misión lunar.',
        solution:
          'Un juego 2D de cinco jornadas en el que los jugadores gestionan Aire, Energía y Escudo, resuelven minijuegos y toman decisiones ante eventos solares. Incluye datos de archivo de NASA DONKI y funciona sin conexión.',
      },
      en: {
        problem:
          'There are few simple interactive resources that explain how space weather can affect a lunar mission.',
        solution:
          'A five-day 2D game where players manage Air, Power, and Shield, solve minigames, and make decisions during solar events. It includes NASA DONKI archive data and runs offline.',
      },
    },
    role: {
      es: 'Proyecto colaborativo: desarrollo de un juego educativo bilingüe.',
      en: 'Collaborative project: development of a bilingual educational game.',
    },
    stack: ['TypeScript', 'Phaser', 'Vite', 'Vitest'],
    images: [
      {
        src: '/images/apps.webp',
        width: 1280,
        height: 720,
        alt: {
          es: 'Captura del juego Entrenador Lunar Junior en una base lunar.',
          en: 'Screenshot of Junior Lunar Trainer at a lunar outpost.',
        },
      },
    ],
    repoUrl: 'https://github.com/Luxzayk/junior-astronaut-trainer-apps',
    featured: true,
  },

  {
    slug: 'teclea',
    title: 'Teclea',
    summary: {
      es: 'Practica mecanografía en español y mejora tu velocidad y precisión con métricas en tiempo real.',
      en: 'Practice Spanish typing and improve your speed and accuracy with real-time metrics.',
    },
    description: {
      es: {
        problem: 'Practicar mecanografía sin métricas ni seguimiento hace difícil medir el progreso y detectar errores frecuentes.',
        solution:
          'Teclea ofrece pruebas por tiempo, por cantidad de palabras o con texto personalizado. Muestra métricas en tiempo real, teclado virtual y resultados; el historial y las preferencias se guardan en el navegador.',
      },
      en: {
        problem: 'Typing practice without metrics or progress tracking makes it difficult to measure improvement and spot frequent errors.',
        solution:
          'Teclea offers timed, word-count, and custom-text tests. It provides real-time metrics, a virtual keyboard, and session results; history and preferences are saved in the browser.',
      },
    },
    role: {
      es: 'Desarrollo de una aplicación web de práctica de mecanografía en español.',
      en: 'Development of a web app for Spanish typing practice.',
    },
    stack: [
      'React 19',
      'TypeScript',
      'TanStack Start',
      'TanStack Router',
      'Tailwind CSS',
      'Vite',
      'Radix UI',
      'Recharts',
    ],
    images: [{
      src: '/images/teclea.webp',
      width: 1912,
      height: 914,
      alt: {
        es: 'Captura de la interfaz web de Teclea.',
        en: 'Screenshot of the Teclea web interface.',
      },
    },],
    demoUrl: 'https://key-craze.vercel.app',
    repoUrl: 'https://github.com/Luxzayk/key-craze',
    featured: true,
  },
  
];
