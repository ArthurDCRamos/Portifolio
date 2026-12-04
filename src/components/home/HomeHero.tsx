
import Link from "next/link";

import SceneLoader from "@/components/experience/SceneLoader";

export default function HomeHero() {
  return (
    <section
      className="relative isolate flex min-h-[92svh] items-center overflow-hidden"
    >
      {/* 3D */}
      <div className="absolute inset-0 z-0">
        <SceneLoader />
      </div>

      {/* Contraste */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(
              90deg,
              #08090B 0%,
              rgba(8,9,11,.92) 35%,
              rgba(8,9,11,.20) 100%
            ),
            linear-gradient(
              0deg,
              #08090B 0%,
              transparent 40%
            )
          `,
        }}
      />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 sm:px-10 lg:px-16">

        <p className="font-mono text-[10px] tracking-[0.25em] text-[#D99A42]">
          01 / ENGINEERING × DESIGN
        </p>

        <h1 className="mt-8 max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
          Sistemas com lógica.
          <br />

          <span className="text-[#D99A42]">
            Experiências com identidade.
          </span>
        </h1>

        <p className="mt-8 max-w-lg text-sm leading-8 text-white/55">
          Desenvolvimento de software, engenharia e design
          visual. Exploro a conexão entre tecnologia,
          estrutura e experiências digitais.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">

          <Link
            href="/projects/"
            className="bg-[#D99A42] px-5 py-4 font-mono text-[10px] tracking-widest text-black transition-colors hover:bg-[#F0B65E]"
          >
            EXPLORE PROJECTS ↗
          </Link>

          <Link
            href="/about/"
            className="border border-white/20 px-5 py-4 font-mono text-[10px] tracking-widest text-white/70 transition-colors hover:border-[#D99A42] hover:text-[#D99A42]"
          >
            ABOUT ME
          </Link>

        </div>

      </div>
    </section>
  );
}
