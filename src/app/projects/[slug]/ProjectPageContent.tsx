
import { notFound } from "next/navigation";

import { projects } from "@/data/projects";
import ProjectDetail from "@/components/projects/ProjectDetail";

interface ProjectPageContentProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPageContent({
  params,
}: ProjectPageContentProps) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
