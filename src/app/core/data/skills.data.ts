export const SKILL_GROUP_IDS = ['frontend', 'backend', 'databases', 'cloud', 'ai'] as const;

export type SkillGroupId = (typeof SKILL_GROUP_IDS)[number];

export interface Skill {
  readonly name: string;
  readonly icon: string;
  readonly group: SkillGroupId;
  readonly featured: boolean;
  readonly learning?: boolean;
}

export const SKILLS: readonly Skill[] = [
  { name: 'Angular', icon: 'angular', group: 'frontend', featured: true },
  { name: 'React', icon: 'react', group: 'frontend', featured: false },
  { name: 'TypeScript', icon: 'typescript', group: 'frontend', featured: true },
  { name: 'JavaScript', icon: 'javascript', group: 'frontend', featured: false },
  { name: 'HTML', icon: 'html5', group: 'frontend', featured: false },
  { name: 'CSS', icon: 'css', group: 'frontend', featured: false },
  { name: 'Tailwind CSS', icon: 'tailwindcss', group: 'frontend', featured: false },
  { name: 'Java', icon: 'java', group: 'backend', featured: true },
  { name: 'Spring Boot', icon: 'springboot', group: 'backend', featured: true },
  { name: 'PostgreSQL', icon: 'postgresql', group: 'databases', featured: true },
  { name: 'MySQL', icon: 'mysql', group: 'databases', featured: true },
  { name: 'SQL Server', icon: 'sqlserver', group: 'databases', featured: false },
  { name: 'Docker', icon: 'docker', group: 'cloud', featured: true, learning: true },
  { name: 'AWS', icon: 'aws', group: 'cloud', featured: false, learning: true },
  { name: 'Git', icon: 'git', group: 'cloud', featured: true },
  { name: 'GitHub', icon: 'github', group: 'cloud', featured: false },
  { name: 'Vercel', icon: 'vercel', group: 'cloud', featured: false },
  { name: 'Render', icon: 'render', group: 'cloud', featured: false },
  { name: 'Supabase', icon: 'supabase', group: 'cloud', featured: false },
  { name: 'Cursor', icon: 'cursor', group: 'ai', featured: false },
  { name: 'Claude', icon: 'claude', group: 'ai', featured: false },
  { name: 'Codex', icon: 'codex', group: 'ai', featured: false },
  { name: 'Antigravity', icon: 'antigravity', group: 'ai', featured: false },
];

const FEATURED_ORDER = [
  'Angular',
  'TypeScript',
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'MySQL',
  'Git',
  'Docker',
] as const;

export const FEATURED_SKILLS: readonly Skill[] = FEATURED_ORDER.flatMap((name) => {
  const skill = SKILLS.find((item) => item.name === name && item.featured);
  return skill ? [skill] : [];
});
