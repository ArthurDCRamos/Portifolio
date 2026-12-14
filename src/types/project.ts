export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "experimental";

export type ProjectVisual =
  | "amber"
  | "steel"
  | "copper";

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectArchitecture {
  name: string;
  responsibility: string;
}
export interface ReadmeSection {
  id: string;
  code: string;
  label: string;
  title: string;
  html: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  readmeSections?: ReadmeSection[];
  year: string;

  summary: string;
  description: string;
  role: string;

  technologies: string[];
  featured: boolean;

  visual: ProjectVisual;
  cover?: string;

  overview: string;
  overviewHtml?: string;
  challenge: string;
  solution: string;

  architecture: ProjectArchitecture[];
  decisions: string[];
  currentState: string;

  gallery?: string[];
  links?: ProjectLink[];
}