
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";

import Link from "next/link";
import Image from "next/image";

import IconeCabecalho from "./icone-cabecalho";

import {
  canaisContato,
  itensNavegacao,
  redesSociais,
  type ItemExternoCabecalho,
  type PaginaAtiva,
  type SecaoMenuAberta,
} from "./dados-cabecalho";

export type { PaginaAtiva } from "./dados-cabecalho";

// ============================================================
// PROPRIEDADES DO MENU SUSPENSO
// ============================================================

interface PropriedadesMenuSuspenso {
  rotulo: string;
  codigo: string;
  estaAberto: boolean;
  idPainel: string;
  aoAlternar: () => void;
  classeContainer: string;
  espacoBotao?: string;
  classeRotulo?: string;
  classePainel: string;
  children: ReactNode;
}

// ============================================================
// MENU SUSPENSO
// ============================================================

function MenuSuspenso({
  rotulo,
  codigo,
  estaAberto,
  idPainel,
  aoAlternar,
  classeContainer,
  espacoBotao = "gap-2",
  classeRotulo = "terminal-label",
  classePainel,
  children,
}: PropriedadesMenuSuspenso) {
  return (
    <div className={`relative flex items-stretch ${classeContainer}`}>
      <button
        type="button"
        onClick={aoAlternar}
        aria-expanded={estaAberto}
        aria-controls={estaAberto ? idPainel : undefined}
        aria-haspopup="true"
        className={`
          terminal-cell
          w-full
          flex items-center justify-between ${espacoBotao}
          cursor-pointer
          transition-colors
          ${
            estaAberto
              ? "bg-graphite/70"
              : "hover:bg-graphite/45"
          }
        `}
      >
        <span className={classeRotulo}>
          {rotulo} / {codigo}
        </span>

        <span className="terminal-label shrink-0">
          {estaAberto ? "[-]" : "[+]"}
        </span>
      </button>

      {estaAberto && (
        <div
          id={idPainel}
          className={`
            terminal-frame
            absolute top-full z-40
            bg-obsidian/95
            terminal-cell
            shadow-[8px_8px_0_rgba(0,0,0,0.40)]
            ${classePainel}
          `}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ============================================================
// LINK EXTERNO
// ============================================================

function LinkExternoCabecalho({
  item,
  aoNavegar,
}: {
  item: ItemExternoCabecalho;
  aoNavegar: () => void;
}) {
  return (
    <a
      href={item.endereco}
      target={item.abrirEmNovaAba ? "_blank" : undefined}
      rel={
        item.abrirEmNovaAba
          ? "noopener noreferrer"
          : undefined
      }
      aria-label={item.descricao ?? `Abrir ${item.rotulo}`}
      title={item.descricao ?? item.rotulo}
      onClick={aoNavegar}
      className="group flex w-fit items-center gap-2"
    >
      <span
        className="
          flex h-8 w-8 shrink-0
          items-center justify-center
          border border-machine-grey/30
          text-warm-ash/65
          transition-colors
          group-hover:border-industrial-amber
          group-hover:bg-graphite/40
          group-hover:text-industrial-amber
        "
      >
        <IconeCabecalho nome={item.icone} />
      </span>

      <span
        className="
          font-sans text-xs
          text-warm-ash/65
          transition-colors
          group-hover:text-warm-ash
        "
      >
        {item.rotulo}
      </span>
    </a>
  );
}

// ============================================================
// PROPRIEDADES DO CABEÇALHO
// ============================================================

interface PropriedadesCabecalho {
  paginaAtiva: PaginaAtiva;
  variante?: "overlay" | "solid";
}

// ============================================================
// CABEÇALHO PRINCIPAL
// ============================================================

export default function CabecalhoSite({
  paginaAtiva,
  variante = "solid",
}: PropriedadesCabecalho) {
  const [secaoAberta, definirSecaoAberta] =
    useState<SecaoMenuAberta>(null);

  const referenciaCabecalho = useRef<HTMLElement | null>(null);
  const idCabecalho = useId();

  const idsMenus = {
    navegacao: `${idCabecalho}-dropdown-nav`,
    redes: `${idCabecalho}-dropdown-network`,
    contato: `${idCabecalho}-dropdown-contact`,
  };

  const alternarSecao = (
    secao: Exclude<SecaoMenuAberta, null>,
  ) => {
    definirSecaoAberta((anterior) =>
      anterior === secao ? null : secao,
    );
  };

  const fecharMenus = () => {
    definirSecaoAberta(null);
  };

  // ==========================================================
  // CONTROLE DAS INTERACOES
  // ==========================================================

  useEffect(() => {
    if (!secaoAberta) return;

    function tratarTeclado(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        definirSecaoAberta(null);
      }
    }

    function tratarPonteiro(evento: PointerEvent) {
      if (
        referenciaCabecalho.current &&
        evento.target instanceof Node &&
        !referenciaCabecalho.current.contains(evento.target)
      ) {
        definirSecaoAberta(null);
      }
    }

    window.addEventListener("keydown", tratarTeclado);
    document.addEventListener("pointerdown", tratarPonteiro);

    return () => {
      window.removeEventListener("keydown", tratarTeclado);
      document.removeEventListener("pointerdown", tratarPonteiro);
    };
  }, [secaoAberta]);

  // ==========================================================
  // SINCRONIZACAO DA ALTURA DO CABECALHO
  // ==========================================================

  useEffect(() => {
    const elementoCabecalho = referenciaCabecalho.current;

    if (!elementoCabecalho) return;

    const atualizarAltura = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${elementoCabecalho.offsetHeight}px`,
      );
    };

    atualizarAltura();

    const observador = new ResizeObserver(atualizarAltura);
    observador.observe(elementoCabecalho);

    return () => observador.disconnect();
  }, []);

  // ==========================================================
  // POSICIONAMENTO
  // ==========================================================

  const posicao =
    variante === "overlay"
      ? "absolute inset-x-0 top-0"
      : "relative";

  return (
    <header
      ref={referenciaCabecalho}
      className={`z-30 w-full ${posicao}`}
    >
      {/* ESTRUTURA TERMINAL */}

      <div
        className="
          grid portfolio-grid
          relative
          border border-machine-grey/25
          bg-obsidian/50
          backdrop-blur-xs
          grid-cols-4
          md:grid-cols-8
          lg:grid-cols-12
          items-stretch
          py-0
        "
      >
        {/* CANTONEIRAS INFERIORES */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-px -left-px z-10
            h-2 w-2 border-b-2 border-l-2
            border-machine-grey/80
          "
        />

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-px -right-px z-10
            h-2 w-2 border-b-2 border-r-2
            border-machine-grey/80
          "
        />

        {/* IDENTIDADE */}

        <Link
          href="/"
          aria-label="Arthur DC Ramos - Home"
          className="
            col-span-4
            md:col-span-3
            lg:col-span-4
            flex items-center gap-3
            p-3 md:p-4
            group
            transition-colors
            hover:bg-graphite/55
            border-b md:border-b-0
            md:border-r border-machine-grey/25
          "
        >
          <Image
            src="/Portifolio/images/FavLogo.svg"
            alt=""
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0 object-contain"
          />

          <span className="flex min-w-0 flex-col gap-0.5">
            <span
              className="
                font-display
                text-sm font-semibold
                tracking-[0.12em]
                text-warm-ash
                transition-colors
                group-hover:text-industrial-amber
              "
            >
              ARTHUR DC RAMOS
            </span>
          </span>
        </Link>

        {/* SISTEMA DE INFORMACOES */}

        <div
          className="
            col-span-4
            md:col-start-4 md:col-span-5
            lg:col-start-7 lg:col-span-6
            grid grid-cols-4
            md:grid-cols-6
            lg:grid-cols-6
          "
        >
          {/* NAVEGACAO */}

          <MenuSuspenso
            rotulo="NAV"
            codigo="01"
            estaAberto={secaoAberta === "navegacao"}
            idPainel={idsMenus.navegacao}
            aoAlternar={() => alternarSecao("navegacao")}
            classeContainer="
              col-span-2
              md:col-span-2
              lg:col-span-2
              border-x border-machine-grey/25
            "
            classePainel="left-[-1px] right-[-1px]"
          >
            <nav
              aria-label="Main navigation"
              className="grid grid-cols-1 gap-2.5"
            >
              {itensNavegacao.map((item) => {
                const estaAtiva = paginaAtiva === item.pagina;

                return (
                  <Link
                    key={item.pagina}
                    href={item.endereco}
                    aria-current={estaAtiva ? "page" : undefined}
                    onClick={fecharMenus}
                    className={`
                      terminal-link
                      flex w-fit items-center gap-2
                      ${
                        estaAtiva
                          ? "text-industrial-amber"
                          : "text-warm-ash/55 hover:text-warm-ash"
                      }
                    `}
                  >
                    <span
                      aria-hidden="true"
                      className={`
                        block h-1 w-1 shrink-0
                        ${
                          estaAtiva
                            ? "bg-industrial-amber"
                            : "bg-transparent"
                        }
                      `}
                    />

                    {item.rotulo}
                  </Link>
                );
              })}
            </nav>
          </MenuSuspenso>

          {/* REDES */}

          <MenuSuspenso
            rotulo="NETWORK"
            codigo="02"
            estaAberto={secaoAberta === "redes"}
            idPainel={idsMenus.redes}
            aoAlternar={() => alternarSecao("redes")}
            classeContainer="
              col-span-1
              md:col-span-2
              lg:col-span-2
              border-x border-machine-grey/25
            "
            espacoBotao="gap-1.5"
            classeRotulo="terminal-label min-w-0 truncate"
            classePainel="
              right-[-1px]
              left-auto md:left-[-1px]
              min-w-[180px]
            "
          >
            <div className="flex flex-col gap-2">
              {redesSociais.map((item) => (
                <LinkExternoCabecalho
                  key={item.rotulo}
                  item={item}
                  aoNavegar={fecharMenus}
                />
              ))}
            </div>
          </MenuSuspenso>

          {/* CONTATO */}

          <MenuSuspenso
            rotulo="CONTACT"
            codigo="03"
            estaAberto={secaoAberta === "contato"}
            idPainel={idsMenus.contato}
            aoAlternar={() => alternarSecao("contato")}
            classeContainer="
              col-span-1
              md:col-span-2
              lg:col-span-2
              border-x border-machine-grey/30
            "
            espacoBotao="gap-1.5"
            classeRotulo="terminal-label min-w-0 truncate"
            classePainel="
              right-[-1px]
              left-auto md:left-[-1px]
              min-w-[180px]
            "
          >
            <div className="flex flex-col gap-2">
              {canaisContato.map((item) => (
                <LinkExternoCabecalho
                  key={item.rotulo}
                  item={item}
                  aoNavegar={fecharMenus}
                />
              ))}
            </div>
          </MenuSuspenso>
        </div>
      </div>
    </header>
  );
}
