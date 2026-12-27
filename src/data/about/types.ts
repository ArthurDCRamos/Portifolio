export interface ExperienceItem {
  id: string;
  reference: string;
  company: string;
  area: string;
  period?: string;
  description: string;
  highlights?: string[];
  status?: "ACTIVE" | "COMPLETED";
}

export interface DisciplineItem {
  id: string;
  reference: string;
  title: string;
  description: string;
  tools?: string[];
}