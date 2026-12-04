
import { Suspense } from "react";
import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";
import ProjectPageContent from "./ProjectPageContent";

import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Arthur D. Ramos`,
    description: project.summary,
  };
}

function ProjectLoading() {
  return (
    <section
      className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16"
      aria-busy="true"
    >
      <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A42]">
        INITIALIZING PROJECT
      </p>

      <div className="mt-8 h-12 w-64 animate-pulse rounded bg-white/10" />

      <div className="mt-12 aspect-[16/8] w-full animate-pulse rounded-xl bg-white/5" />
    </section>
  );
}

export default function ProjectPage({
  params,
}: ProjectPageProps) {
  return (
    <SiteLayout activePage="projects">
      <Suspense fallback={<ProjectLoading />}>
        <ProjectPageContent params={params} />
      </Suspense>
    </SiteLayout>
  );
}
