export interface SkillGroup {
  readonly id: string;
  readonly titleKey: string;
  readonly items: readonly string[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    titleKey: 'skills.frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'React'],
  },
  {
    id: 'backend',
    titleKey: 'skills.backend',
    items: ['Java', 'Spring Boot', 'Python'],
  },
  {
    id: 'databases',
    titleKey: 'skills.databases',
    items: ['MySQL', 'Firebase'],
  },
  {
    id: 'tools',
    titleKey: 'skills.tools',
    items: ['Git', 'GitHub', 'Figma'],
  },
];
