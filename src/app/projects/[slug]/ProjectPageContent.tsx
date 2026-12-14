import { notFound } from "next/navigation";

import { projects as fallbackProjects } from "@/data/projects";
import { fetchGitHubProjectBySlug } from "@/lib/github";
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

  const project = await fetchGitHubProjectBySlug({
    username: GITHUB_USERNAME,
    slug,
    fallbackProjects,
  });

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}