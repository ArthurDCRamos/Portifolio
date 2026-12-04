
import type { ProjectStatus } from "@/types/project";

export const statusLabels: Record<ProjectStatus, string> = {
  completed: "Concluído",
  "in-progress": "Em desenvolvimento",
  experimental: "Experimental",
};

export const statusStyles: Record<ProjectStatus, string> = {
  completed:
    "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",

  "in-progress":
    "border-amber-500/30 text-amber-400 bg-amber-500/5",

  experimental:
    "border-sky-500/30 text-sky-400 bg-sky-500/5",
};
