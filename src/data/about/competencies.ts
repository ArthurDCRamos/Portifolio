
import type {
  CompetencyAxis,
  CompetencyProfile,
  CompetencyRatings,
} from "./types";

/* =========================================================
   RADAR AXES
   Oito dimensões de avaliação técnica
   ========================================================= */

export const competencyAxes: CompetencyAxis[] = [
  {
    id: "fundamentals",
    label: "Fundamentos",
    shortLabel: "FUND",
  },
  {
    id: "logic",
    label: "Lógica",
    shortLabel: "LOGIC",
  },
  {
    id: "structure",
    label: "Estruturação",
    shortLabel: "STRUCT",
  },
  {
    id: "oop",
    label: "Orientação a Objetos",
    shortLabel: "OOP",
  },
  {
    id: "backend",
    label: "Back-end",
    shortLabel: "BACK",
  },
  {
    id: "apis",
    label: "APIs e Integrações",
    shortLabel: "APIs",
  },
  {
    id: "data",
    label: "Banco de Dados",
    shortLabel: "DATA",
  },
  {
    id: "practice",
    label: "Aplicação Prática",
    shortLabel: "PRACT",
  },
];

/* =========================================================
   COMPETENCY RATINGS
   Escala: 0 = não avaliado | 1 a 5 = nível de domínio

   Edite os valores abaixo para atualizar os gráficos.
   ========================================================= */

const competencyRatings = {
  python: {
    fundamentals: 5,
    logic: 5,
    structure: 4,
    oop: 5,
    backend: 4,
    apis: 4,
    data: 4,
    practice: 4,
  },

  java: {
    fundamentals: 5,
    logic: 5,
    structure: 5,
    oop: 5,
    backend: 5,
    apis: 3,
    data: 4,
    practice: 5,
  },

  csharp: {
    fundamentals: 4,
    logic: 3,
    structure: 3,
    oop: 4,
    backend: 3,
    apis: 4,
    data: 3,
    practice: 4,
  },

  php: {
    fundamentals: 5,
    logic: 4,
    structure: 5,
    oop: 5,
    backend: 5,
    apis: 3,
    data: 4,
    practice: 4,
  },

  rust: {
    fundamentals: 4,
    logic: 4,
    structure: 3,
    oop: 5,
    backend: 3,
    apis: 3,
    data: 4,
    practice: 4,
  },

  typescript: {
    fundamentals: 4,
    logic: 3,
    structure: 3,
    oop: 4,
    backend: 3,
    apis: 3,
    data: 3,
    practice: 4,
  },
} satisfies Record<string, CompetencyRatings>;

/* =========================================================
   COMPETENCY PROFILES
   Cada perfil recebe sua avaliação individual.
   ========================================================= */

export const competencies: CompetencyProfile[] = [
  {
    id: "python",
    reference: "AR.CMP.01",
    name: "Python",
    category: "language",
    summary: "Backend · Automação · Inteligência Artificial",
    description:
      "Desenvolvimento de aplicações com Python, utilização de Flask para construção de back-end, integração com modelos de linguagem locais e automação de processos.",
    tools: [
      "Python",
      "Flask",
      "REST APIs",
      "LLM Integration",
      "Automation",
    ],
    ratings: competencyRatings.python,
  },

  {
    id: "java",
    reference: "AR.CMP.02",
    name: "Java",
    category: "language",
    summary: "Programação · POO · Persistência",
    description:
      "Desenvolvimento de aplicações utilizando lógica de programação, orientação a objetos, integração com bancos relacionais e organização de código.",
    tools: [
      "Java",
      "OOP",
      "JDBC",
      "MySQL",
      "DAO",
    ],
    ratings: competencyRatings.java,
  },

  {
    id: "csharp",
    reference: "AR.CMP.03",
    name: "C# / .NET",
    category: "language",
    summary: "Backend · APIs · Arquitetura",
    description:
      "Estudo e desenvolvimento de aplicações com C# e .NET, incluindo APIs, arquitetura em camadas, persistência com Entity Framework Core e testes automatizados.",
    tools: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Entity Framework Core",
      "SQLite",
      "xUnit",
    ],
    ratings: competencyRatings.csharp,
  },

  {
    id: "php",
    reference: "AR.CMP.04",
    name: "PHP",
    category: "language",
    summary: "Web · Backend · Banco de Dados",
    description:
      "Desenvolvimento de aplicações web e operações CRUD, com integração a bancos relacionais e organização de código utilizando MVC e DAO.",
    tools: [
      "PHP",
      "MySQL",
      "CRUD",
      "MVC",
      "DAO",
      "XAMPP",
    ],
    ratings: competencyRatings.php,
  },

  {
    id: "rust",
    reference: "AR.CMP.05",
    name: "Rust",
    category: "language",
    summary: "Backend · Sistemas · Persistência",
    description:
      "Exploração do ecossistema Rust para construção de back-ends, APIs e sistemas locais, com utilização de Axum, SQLx e SQLite.",
    tools: [
      "Rust",
      "Axum",
      "SQLx",
      "SQLite",
      "REST APIs",
    ],
    ratings: competencyRatings.rust,
  },

  {
    id: "typescript",
    reference: "AR.CMP.06",
    name: "JavaScript / TypeScript",
    category: "language",
    summary: "Frontend · Interfaces · Integrações",
    description:
      "Desenvolvimento de interfaces e aplicações web com JavaScript e TypeScript, utilizando React e Next.js, integração de componentes e comunicação com serviços.",
    tools: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Three.js",
    ],
    ratings: competencyRatings.typescript,
  },
];
