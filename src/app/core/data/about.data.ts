import { PROJECTS } from './projects.data';
import { SKILLS } from './skills.data';

export interface AboutStat {
  readonly id: string;
  readonly value: number;
  readonly labelKey: string;
}

// Cifras reales: proyectos publicados, tecnologías de skills.data y el año de ingreso.
export const ABOUT_STATS: readonly AboutStat[] = [
  { id: 'projects', value: PROJECTS.length, labelKey: 'about.stats.projects' },
  { id: 'technologies', value: SKILLS.length, labelKey: 'about.stats.technologies' },
  { id: 'since', value: 2024, labelKey: 'about.stats.since' },
];
