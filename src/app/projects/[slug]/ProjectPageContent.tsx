
import { notFound } from "next/navigation";

import { projects as projetosAlternativos } from "@/data/projects";
import { fetchGitHubProjectBySlug } from "@/lib/github";
import DetalheProjeto from "@/components/projects/ProjectDetail";

interface PropriedadesConteudoPaginaProjeto {
  params: Promise<{
    slug: string;
  }>;
}

const USUARIO_GITHUB = "ArthurDCRamos";

export default async function ConteudoPaginaProjeto({
  params,
}: PropriedadesConteudoPaginaProjeto) {
  const { slug } = await params;

  const projeto = await fetchGitHubProjectBySlug({
    username: USUARIO_GITHUB,
    slug,
    fallbackProjects: projetosAlternativos,
  });

  if (!projeto) {
    notFound();
  }

  return <DetalheProjeto projeto={projeto} />;
}
