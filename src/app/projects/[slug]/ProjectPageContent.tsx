import { notFound } from "next/navigation";

import { projects as fallbackProjects } from "@/data/projects";
import { fetchGitHubRepos } from "@/lib/github";
import ProjectDetail from "@/components/projects/ProjectDetail";

interface ProjectPageContentProps {
  params: Promise<{
    slug: string;
  }>;
}

const GITHUB_USERNAME = "ArthurDCRamos";

export default async function ProjectPageContent({
  params,
}: ProjectPageContentProps) {
  const { slug } = await params;

  const projects = await fetchGitHubRepos({
    username: GITHUB_USERNAME,
    includeReadme: true, // puxa o README.md do repo para o detalhe do projeto
    fallbackProjects,
  });

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}