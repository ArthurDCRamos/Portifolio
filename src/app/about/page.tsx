
import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";

export const metadata: Metadata = {
  title: "About | Arthur D. Ramos",
  description: "Perfil, trajetória e competências profissionais.",
};

export default function AboutPage() {
  return (
    <SiteLayout activePage="about">

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">

        <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A42]">
          PROFILE / 001
        </p>

        <h1 className="mt-6 text-5xl tracking-tight sm:text-7xl">
          About
          <br />
          <span className="text-[#D99A42]">Me.</span>
        </h1>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-2">

          <h2 className="text-3xl leading-tight sm:text-4xl">
            Technology is a tool.
            <br />
            Design is a language.
          </h2>

          <div>
            <p className="text-sm leading-8 text-white/55">
              Um espaço para apresentar minha trajetória,
              formação, experiências e interesses profissionais.
              Minha abordagem combina desenvolvimento de software,
              pensamento lógico e construção de experiências visuais.
            </p>
          </div>

        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-3">

          {[
            {
              title: "Development",
              description: "Aplicações, APIs e desenvolvimento web.",
            },
            {
              title: "Engineering",
              description: "Arquitetura, lógica e estrutura de sistemas.",
            },
            {
              title: "Design",
              description: "Identidade visual e experiências digitais.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-t border-white/15 py-6"
            >
              <h3 className="text-xl">{item.title}</h3>

              <p className="mt-4 text-sm leading-7 text-white/45">
                {item.description}
              </p>
            </article>
          ))}

        </div>

      </section>

    </SiteLayout>
  );
}
