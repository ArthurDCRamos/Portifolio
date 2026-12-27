
import type { DisciplineItem } from "./types";

export const disciplines: DisciplineItem[] = [
  {
    id: "001",
    reference: "AR.DSC.01",
    title: "Software Development",
    description:
      "Desenvolvimento de sistemas, automação de processos, integração de APIs, arquitetura e soluções digitais.",
    tools: [
      "Python",
      "Java",
      "C#",
      "PHP",
      "Rust",
      "SQL",
      "REST APIs",
      "Automation",
    ],
  },
  {
    id: "002",
    reference: "AR.DSC.02",
    title: "Technical & Industrial",
    description:
      "Ferramentaria, fabricação de moldes, usinagem CNC, metrologia dimensional e processos industriais.",
    tools: [
      "Mold Making",
      "CAD/CAM",
      "SolidCAM",
      "CNC Programming",
      "FANUC / Mitsubishi / Siemens / MACH 9",
      "CAM2 Measure 10.6",
      "3D Metrology",
      "EDM",
    ],
  },
  {
    id: "003",
    reference: "AR.DSC.03",
    title: "3D & Product Design",
    description:
      "Modelagem tridimensional, visualização de produtos, projetos de mobiliário e detalhamento técnico.",
    tools: [
      "Cinema 4D",
      "Google SketchUp",
      "Blender",
      "3D Modeling",
      "Rendering",
      "Technical Drafting",
    ],
  },
  {
    id: "004",
    reference: "AR.DSC.04",
    title: "Graphic Design",
    description:
      "Identidade visual, design editorial, comunicação publicitária, manipulação de imagens e interfaces web.",
    tools: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "CorelDRAW",
      "Affinity",
      "Vegas Pro",
      "After Effects",
      "Premiere Pro",
    ],
  },
];
