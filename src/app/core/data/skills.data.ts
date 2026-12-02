export const SKILL_GROUP_IDS = ['frontend', 'backend', 'databases', 'tools'] as const;

export type SkillGroupId = (typeof SKILL_GROUP_IDS)[number];

export interface Skill {
  readonly name: string;
  readonly icon: string;
  readonly group: SkillGroupId;
}

export const SKILLS: readonly Skill[] = [
  { name: 'Angular', icon: 'angular', group: 'frontend' },
  { name: 'TypeScript', icon: 'typescript', group: 'frontend' },
  { name: 'JavaScript', icon: 'javascript', group: 'frontend' },
  { name: 'HTML', icon: 'html5', group: 'frontend' },
  { name: 'CSS', icon: 'css', group: 'frontend' },
  { name: 'Java', icon: 'java', group: 'backend' },
  { name: 'Spring Boot', icon: 'springboot', group: 'backend' },
  { name: 'PostgreSQL', icon: 'postgresql', group: 'databases' },
  { name: 'MySQL', icon: 'mysql', group: 'databases' },
  { name: 'Git', icon: 'git', group: 'tools' },
  { name: 'GitHub', icon: 'github', group: 'tools' },
  { name: 'Vercel', icon: 'vercel', group: 'tools' },
  { name: 'Render', icon: 'render', group: 'tools' },
  { name: 'Cursor', icon: 'cursor', group: 'tools' },
];
