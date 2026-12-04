
import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "financehome",
    slug: "financehome",
    title: "FinanceHome",
    category: "Software Engineering",
    status: "in-progress",
    year: "2026",

    summary:
      "Um ambiente financeiro local desenvolvido para organizar informações e operações financeiras.",

    description:
      "Dashboard financeiro com foco em organização de dados, visualização de informações e gerenciamento de registros.",

    role:
      "Desenvolvimento da aplicação, arquitetura e implementação do backend.",

    technologies: [
      "Rust",
      "Axum",
      "SQLx",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    featured: true,
    visual: "amber",

    overview:
      "FinanceHome é uma aplicação financeira de execução local. O projeto explora a construção de um sistema integrado, combinando persistência de dados, processamento no backend e uma interface web.",

    challenge:
      "Estruturar uma aplicação capaz de centralizar informações financeiras e oferecer operações de consulta e gerenciamento com uma arquitetura simples e sustentável.",

    solution:
      "Utilização de Rust com Axum para a camada de aplicação, SQLx para acesso aos dados e SQLite como mecanismo de persistência.",

    architecture: [
      {
        name: "Backend",
        responsibility:
          "Rust e Axum para processamento das requisições e organização das operações.",
      },
      {
        name: "Persistence",
        responsibility:
          "SQLx e SQLite para comunicação e armazenamento dos dados.",
      },
      {
        name: "Interface",
        responsibility:
          "Dashboard web para visualização e gerenciamento financeiro.",
      },
    ],

    decisions: [
      "Execução local como premissa inicial do sistema.",
      "SQLite para persistência simplificada.",
      "Separação entre processamento, persistência e interface.",
    ],

    currentState:
      "Em desenvolvimento. A próxima evolução contempla a consolidação das operações CRUD e da interface web.",
  },

  {
    id: "lia",
    slug: "lia",
    title: "L.I.A.",
    category: "Artificial Intelligence",
    status: "experimental",
    year: "2026",

    summary:
      "Uma aplicação de inteligência artificial local com interface web e comunicação com modelos de linguagem.",

    description:
      "Sistema de interação com modelos de linguagem, autenticação de usuários e integração com uma API compatível com OpenAI.",

    role:
      "Desenvolvimento da aplicação web, integração com o modelo e implementação do fluxo de autenticação.",

    technologies: [
      "Python",
      "Flask",
      "Qwen",
      "REST API",
      "bcrypt",
      "JSON",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    featured: true,
    visual: "steel",

    overview:
      "L.I.A. é uma aplicação web que permite interagir com modelos de linguagem executados em ambiente local, utilizando uma interface de chat e um backend próprio.",

    challenge:
      "Criar um fluxo integrado entre autenticação, interface de conversação e comunicação com um serviço de inferência local.",

    solution:
      "Desenvolvimento de uma aplicação Flask, com cadastro e login, controle de autenticação e comunicação com uma API compatível com o formato OpenAI.",

    architecture: [
      {
        name: "Web Application",
        responsibility:
          "Flask responsável pelas rotas e pela comunicação entre interface e backend.",
      },
      {
        name: "Authentication",
        responsibility:
          "Autenticação com bcrypt e controle de sessão por token.",
      },
      {
        name: "LLM Integration",
        responsibility:
          "Integração com serviço local de inferência através de API compatível com OpenAI.",
      },
    ],

    decisions: [
      "Prioridade para execução local.",
      "Separação entre interface web e serviço de inferência.",
      "Utilização de uma API compatível para facilitar a integração com modelos.",
    ],

    currentState:
      "Protótipo funcional com fluxo de autenticação e comunicação com modelo de linguagem local.",
  },

  {
    id: "brand-identity",
    slug: "brand-identity",
    title: "Brand Identity",
    category: "Visual Design",
    status: "completed",
    year: "2026",

    summary:
      "Desenvolvimento de identidade visual com linguagem própria, aplicações gráficas e documentação de marca.",

    description:
      "Projeto de identidade visual que explora construção de marca, composição, tipografia, elementos gráficos e apresentação editorial.",

    role:
      "Direção visual, desenvolvimento dos elementos gráficos e documentação da identidade.",

    technologies: [
      "Illustrator",
      "InDesign",
      "Photoshop",
      "Cinema 4D",
      "Affinity",
    ],

    featured: true,
    visual: "copper",

    overview:
      "Projeto de construção de identidade visual com foco na coerência entre linguagem gráfica, elementos visuais e aplicações da marca.",

    challenge:
      "Construir uma identidade reconhecível, com consistência visual e aplicações que funcionassem em diferentes contextos.",

    solution:
      "Desenvolvimento de um sistema visual próprio, utilizando ferramentas de design gráfico, composição editorial e modelagem tridimensional.",

    architecture: [
      {
        name: "Visual Identity",
        responsibility:
          "Definição de elementos gráficos, tipografia e linguagem da marca.",
      },
      {
        name: "Editorial Design",
        responsibility:
          "Organização das diretrizes e aplicações em formato de brandbook.",
      },
      {
        name: "3D Visualization",
        responsibility:
          "Uso de modelagem e renderização para desenvolver apresentações visuais.",
      },
    ],

    decisions: [
      "Consistência entre identidade e aplicações.",
      "Sistema visual próprio em vez de utilização de templates genéricos.",
      "Integração entre design gráfico e visualização tridimensional.",
    ],

    currentState:
      "Identidade visual e documentação desenvolvidas, com apresentação publicada no LinkedIn.",
  },
];
