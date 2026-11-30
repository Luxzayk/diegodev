import { PROJECTS } from './projects.data';
import { TECHNOLOGIES } from './tech.data';

export interface AboutStat {
  readonly id: string;
  readonly value: number;
  readonly labelKey: string;
}

// Cifras reales: proyectos publicados, la lista de la marquesina y el año de ingreso.
export const ABOUT_STATS: readonly AboutStat[] = [
  { id: 'projects', value: PROJECTS.length, labelKey: 'about.stats.projects' },
  { id: 'technologies', value: TECHNOLOGIES.length, labelKey: 'about.stats.technologies' },
  { id: 'since', value: 2024, labelKey: 'about.stats.since' },
];
