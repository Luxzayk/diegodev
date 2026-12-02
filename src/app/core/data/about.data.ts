import { PROJECTS } from './projects.data';
import { FEATURED_SKILLS } from './skills.data';

export interface AboutStat {
  readonly id: string;
  readonly value: number;
  readonly labelKey: string;
}

// Cifras reales: proyectos publicados, skills featured y el año de ingreso.
export const ABOUT_STATS: readonly AboutStat[] = [
  { id: 'projects', value: PROJECTS.length, labelKey: 'about.stats.projects' },
  { id: 'technologies', value: FEATURED_SKILLS.length, labelKey: 'about.stats.technologies' },
  { id: 'since', value: 2024, labelKey: 'about.stats.since' },
];
