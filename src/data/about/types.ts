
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

/* =========================================================
   COMPETENCIES
   ========================================================= */

export type CompetencyAxisId =
  | "fundamentals"
  | "logic"
  | "structure"
  | "oop"
  | "backend"
  | "apis"
  | "data"
  | "practice";

export interface CompetencyAxis {
  id: CompetencyAxisId;
  label: string;
  shortLabel: string;
}

export type CompetencyRatings = Partial<
  Record<CompetencyAxisId, number>
>;

export interface CompetencyProfile {
  id: string;
  reference: string;
  name: string;
  category: "language" | "web" | "platform";
  summary: string;
  description: string;
  tools: string[];
  ratings: CompetencyRatings;
}
