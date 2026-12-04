
import type { Metadata } from "next";

import SiteLayout from "@/components/interface/SiteLayout";

export const metadata: Metadata = {
  title: "Contact | Arthur D. Ramos",
  description: "Contato profissional e colaborações.",
};

export default function ContactPage() {
  return (
    <SiteLayout activePage="contact">

      <section className="mx-auto flex min-h-[75svh] max-w-7xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">

        <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A42]">
          CONNECTION / 001
        </p>

        <h1 className="mt-8 max-w-3xl text-5xl leading-tight tracking-tight sm:text-7xl">
          Let's build
          <br />
          <span className="text-[#D99A42]">something.</span>
        </h1>

        <p className="mt-8 max-w-lg text-sm leading-8 text-white/50">
          Estou aberto a oportunidades profissionais,
          colaborações e novos desafios na área de tecnologia
          e desenvolvimento.
        </p>

        <div className="mt-16 border-t border-white/10 pt-8">

          <p className="font-mono text-[10px] tracking-widest text-white/35">
            PROFESSIONAL CONTACT
          </p>

          <p className="mt-5 text-sm text-white/60">
            Os canais de contato serão configurados antes
            da publicação da versão pública.
          </p>

        </div>

      </section>

    </SiteLayout>
  );
}
