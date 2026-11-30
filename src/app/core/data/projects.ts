export interface ProjectRef {
  slug: string;
  stack: readonly string[];
  demoUrl?: string;
  codeUrl?: string;
}

export const PROJECTS: readonly ProjectRef[] = [];
