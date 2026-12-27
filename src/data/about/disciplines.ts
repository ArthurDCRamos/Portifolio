import type { DisciplineItem } from "./types";

export const disciplines: DisciplineItem[] = [
  {
    id: "001",
    reference: "AR.DSC.01",
    title: "Software Development",
    description: "Desenvolvimento de sistemas, aplicações e soluções digitais.",
    tools: ["TypeScript", "Next.js", "Python", "C#"],
  },
  {
    id: "002",
    reference: "AR.DSC.02",
    title: "Engineering",
    description: "Lógica, processos, modelagem e resolução de problemas.",
    tools: ["Sistemas", "Modelagem 3D", "Automação"],
  },
  {
    id: "003",
    reference: "AR.DSC.03",
    title: "Graphic Design",
    description: "Identidade visual, comunicação e experiências visuais.",
    tools: ["Illustrator", "Photoshop", "InDesign", "Cinema 4D"],
  },
];