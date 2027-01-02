"use client";

import { useEffect, useRef } from "react";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

import { PALETA } from "./configuracao";
import { EstruturaNucleo } from "./componentes/EstruturaNucleo";
import { LimitadorQuadros } from "./componentes/LimitadorQuadros";

/* =========================================
   BANCO DE EVENTOS DE AUDITORIA
========================================= */

const EVENTOS_LOG = [
  "NEURAL_MATRIX_SYNC",
  "SYNAPTIC_PATHWAY_ACTIVE",
  "SIGNAL_RECONSTRUCTION",
  "NODE_CONNECTION_ESTABLISHED",
  "MEMORY_BUFFER_ALLOCATION",
  "ENERGY_DISTRIBUTION_STABLE",
  "PACKET_STREAM_RECEIVED",
  "NETWORK_TOPOLOGY_UPDATED",
  "CORE_INTEGRITY_CHECK",
  "PROCESS_EXECUTION_COMPLETE",
  "SIGNAL_DEVIATION_DETECTED",
  "ROUTE_RECONFIGURATION",
  "DATA_STREAM_PROCESSING",
  "INTERNAL_LOOP_ACTIVE",
  "PROTOCOL_HANDSHAKE_COMPLETE",
  "CONNECTION_STABILIZED",
  "NEURAL_RESPONSE_DETECTED",
  "SYNAPTIC_ROUTE_REBUILT",
  "BUFFER_SYNCHRONIZATION",
  "SYSTEM_DIAGNOSTICS_RUNNING",
  "THREAD_ALLOCATION_COMPLETE",
  "MEMORY_SEGMENT_ACCESS",
  "SIGNAL_FREQUENCY_ANALYSIS",
  "REACTOR_OUTPUT_MONITORING",
  "NODE_CLUSTER_INITIALIZED",
  "PACKET_VALIDATION_SUCCESS",
  "CORE_PROCESS_RESTARTED",
  "NETWORK_TRACE_COMPLETE",
  "COMPUTATION_CYCLE_ACTIVE",
  "SUBSYSTEM_RESPONSE_RECEIVED",
  "KERNEL_INTERRUPT_HANDLED",
  "CACHE_INVALIDATION_COMPLETE",
  "ROUTING_TABLE_REBUILT",
  "ENCRYPTION_KEY_ROTATED",
  "SYNAPTIC_WEIGHT_UPDATED",
  "DATA_INTEGRITY_VERIFIED",
  "THREAD_POOL_REBALANCED",
  "MEMORY_PAGE_COMMITTED",
  "SIGNAL_NOISE_FILTERED",
  "PROCESS_PRIORITY_CHANGED",
];

const ESTADOS_LOG = [
  "ACTIVE",
  "PROCESSING",
  "SYNCHRONIZED",
  "RUNNING",
  "STABLE",
  "REBUILDING",
  "TRANSMITTING",
  "LISTENING",
  "EXECUTING",
  "VALIDATING",
  "ALLOCATING",
  "COMMITTING",
];

const SUBSISTEMAS = [
  "CORE",
  "NEURAL",
  "MEMORY",
  "NETWORK",
  "REACTOR",
  "SIGNAL",
  "KERNEL",
  "SYNAPTIC",
  "PROCESS",
  "ARCHIVE",
  "ROUTER",
  "MATRIX",
];

/* =========================================
   CONFIGURAÇÃO DOS DESTAQUES
========================================= */

const INTERVALO_DESTAQUE = 29;
const QUANTIDADE_SEGMENTOS_DESTAQUE = 7;
const INTERVALO_LINHA_ESTENDIDA = 7;
const QUANTIDADE_SEGMENTOS_EXTENSOS = 8;

/* =========================================
   UTILITÁRIOS
========================================= */

function numeroDeterministico(
  semente: number,
  indice: number,
  variacao: number,
) {
  const valor =
    Math.sin(
      (semente + 1) * 127.1 +
      (indice + 1) * 311.7 +
      variacao * 74.7,
    ) * 43758.5453;

  return valor - Math.floor(valor);
}

function valorNumerico(
  semente: number,
  indice: number,
  variacao: number,
  minimo: number,
  maximo: number,
  casas = 0,
) {
  const valor =
    minimo +
    numeroDeterministico(semente, indice, variacao) *
      (maximo - minimo);

  return valor.toFixed(casas);
}

function obterHorario() {
  const agora = new Date();

  const horas = String(agora.getHours()).padStart(2, "0");
  const minutos = String(agora.getMinutes()).padStart(2, "0");
  const segundos = String(agora.getSeconds()).padStart(2, "0");
  const ms = String(agora.getMilliseconds()).padStart(3, "0");

  return `${horas}:${minutos}:${segundos}.${ms}`;
}

/* =========================================
   GERADOR DE LINHAS ESPECIAIS
========================================= */

function gerarLinhaDestaque(
  semente: number,
  indice: number,
) {
  const segmentos = Array.from(
    { length: QUANTIDADE_SEGMENTOS_DESTAQUE },
    (_, posicao) => {
      const base = indice * 17 + posicao * 13;

      const node = Math.floor(
        numeroDeterministico(semente, base, 1) * 9999,
      )
        .toString()
        .padStart(4, "0");

      const cpu = valorNumerico(
        semente,
        base,
        2,
        12,
        98,
        1,
      );

      const gpu = valorNumerico(
        semente,
        base,
        3,
        8,
        96,
        1,
      );

      const latencia = valorNumerico(
        semente,
        base,
        4,
        0.01,
        9.99,
        2,
      );

      const pacotes = valorNumerico(
        semente,
        base,
        5,
        1000,
        999999,
      );

      const memoria = valorNumerico(
        semente,
        base,
        6,
        1024,
        16384,
      );

      const hash = Math.floor(
        numeroDeterministico(semente, base, 7) *
          4294967295,
      )
        .toString(16)
        .toUpperCase()
        .padStart(8, "0");

      return (
        `TRACE_${posicao}={` +
        `NODE:${node};` +
        `CPU:${cpu}%;` +
        `GPU:${gpu}%;` +
        `LAT:${latencia}MS;` +
        `PACKETS:${pacotes};` +
        `MEM:${memoria}MB;` +
        `HASH:${hash}` +
        `}`
      );
    },
  );

  const identificador = Math.floor(
    numeroDeterministico(semente, indice, 90) *
      4294967295,
  )
    .toString(16)
    .toUpperCase()
    .padStart(8, "0");

  return (
    `[${obterHorario()}] ` +
    `FULL_AUDIT::CORE_TRACE ` +
    `ID=${identificador} ` +
    `STATUS=COMPREHENSIVE_SCAN ` +
    `DEPTH=FULL_SYSTEM ` +
    segmentos.join(" // ") +
    ` // AUDIT_END=${identificador}`
  );
}

/* =========================================
   GERADOR DE TELEMETRIA ESTENDIDA
========================================= */

function gerarLinhaEstendida(
  semente: number,
  indice: number,
) {
  const segmentos = Array.from(
    { length: QUANTIDADE_SEGMENTOS_EXTENSOS },
    (_, posicao) => {
      const base = indice * 31 + posicao * 17;

      const node = Math.floor(
        numeroDeterministico(semente, base, 1) * 9999,
      )
        .toString()
        .padStart(4, "0");

      const cpu = valorNumerico(
        semente,
        base,
        2,
        12,
        98,
        1,
      );

      const gpu = valorNumerico(
        semente,
        base,
        3,
        8,
        96,
        1,
      );

      const memoria = valorNumerico(
        semente,
        base,
        4,
        1024,
        16384,
      );

      const latencia = valorNumerico(
        semente,
        base,
        5,
        0.01,
        9.99,
        2,
      );

      const pacotes = valorNumerico(
        semente,
        base,
        6,
        1000,
        999999,
      );

      const hash = Math.floor(
        numeroDeterministico(semente, base, 7) *
          4294967295,
      )
        .toString(16)
        .toUpperCase()
        .padStart(8, "0");

      const subsistemaIndex = Math.floor(
        numeroDeterministico(semente, base, 8) *
          SUBSISTEMAS.length,
      );

      return (
        `NODE=${node} ` +
        `SYS=${SUBSISTEMAS[subsistemaIndex]} ` +
        `CPU=${cpu}% GPU=${gpu}% ` +
        `MEM=${memoria}MB LAT=${latencia}MS ` +
        `PACKETS=${pacotes} HASH=${hash}`
      );
    },
  );

  return (
    `[${obterHorario()}] ` +
    `EXTENDED_TRACE::FULL_PATH_ANALYSIS ` +
    `SEQ=${String(indice).padStart(6, "0")} ` +
    segmentos.join(" // ") +
    ` // TRACE_COMPLETE`
  );
}

/* =========================================
   GERADOR DE REGISTROS
========================================= */

function gerarLinhaLog(
  semente: number,
  indice: number,
  permitirDestaque = false,
) {
  if (
    permitirDestaque &&
    indice % INTERVALO_DESTAQUE === 0
  ) {
    return gerarLinhaDestaque(semente, indice);
  }

  if (
    permitirDestaque &&
    indice % INTERVALO_LINHA_ESTENDIDA === 3
  ) {
    return gerarLinhaEstendida(semente, indice);
  }

  const eventoIndex = Math.floor(
    numeroDeterministico(semente, indice, 1) *
      EVENTOS_LOG.length,
  );

  const estadoIndex = Math.floor(
    numeroDeterministico(semente, indice, 2) *
      ESTADOS_LOG.length,
  );

  const subsistemaIndex = Math.floor(
    numeroDeterministico(semente, indice, 3) *
      SUBSISTEMAS.length,
  );

  const node = Math.floor(
    numeroDeterministico(semente, indice, 4) * 9999,
  )
    .toString()
    .padStart(4, "0");

  const thread = Math.floor(
    numeroDeterministico(semente, indice, 5) * 999,
  )
    .toString()
    .padStart(3, "0");

  const hash = Math.floor(
    numeroDeterministico(semente, indice, 6) * 4294967295,
  )
    .toString(16)
    .toUpperCase()
    .padStart(8, "0");

  const cpu = valorNumerico(semente, indice, 7, 12, 98, 1);
  const gpu = valorNumerico(semente, indice, 8, 8, 96, 1);
  const memoria = valorNumerico(semente, indice, 9, 1024, 16384);
  const vram = valorNumerico(semente, indice, 10, 512, 8192);
  const temperatura = valorNumerico(semente, indice, 11, 32, 84, 1);
  const latencia = valorNumerico(semente, indice, 12, 0.01, 9.99, 2);
  const buffer = valorNumerico(semente, indice, 13, 10, 99, 1);
  const pacotes = valorNumerico(semente, indice, 14, 100, 999999);
  const conexoes = valorNumerico(semente, indice, 15, 10, 5000);
  const frequencia = valorNumerico(semente, indice, 16, 120, 5200);
  const voltagem = valorNumerico(semente, indice, 17, 0.8, 1.4, 2);

  const ciclo = String(indice).padStart(6, "0");

  const horario = obterHorario();
  const subsistema = SUBSISTEMAS[subsistemaIndex];
  const evento = EVENTOS_LOG[eventoIndex];
  const estado = ESTADOS_LOG[estadoIndex];

  switch (indice % 5) {
    case 0:
      return (
        `[${horario}] ${subsistema}::${evento} ` +
        `NODE=${node} STATE=${estado} HASH=${hash}`
      );

    case 1:
      return (
        `[${horario}] RESOURCE:: ` +
        `CPU=${cpu}% GPU=${gpu}% ` +
        `MEM=${memoria}MB VRAM=${vram}MB`
      );

    case 2:
      return (
        `[${horario}] NETWORK:: ` +
        `PACKETS=${pacotes} LAT=${latencia}MS ` +
        `CONNECTIONS=${conexoes} ROUTE=${hash.slice(0, 4)}`
      );

    case 3:
      return (
        `[${horario}] SIGNAL:: ` +
        `FREQ=${frequencia}MHZ VOLT=${voltagem}V ` +
        `BUFFER=${buffer}% THREAD=${thread}`
      );

    default:
      return (
        `[${horario}] AUDIT:: ` +
        `SEQ=${ciclo} EVENT=${evento} ` +
        `TEMP=${temperatura}C CRC=${hash} ` +
        `ROUTE=${node}`
      );
  }
}

/* =========================================
   TERMINAL COM MOVIMENTO SUAVE
========================================= */

type TerminalFluxoProps = {
  classe: string;
  intervalo: number;
  semente: number;
  permitirDestaques?: boolean;
};

function TerminalFluxo({
  classe,
  intervalo,
  semente,
  permitirDestaques = false,
}: TerminalFluxoProps) {
  const regiaoRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);

  const sequenciaRef = useRef(0);

  useEffect(() => {
    const regiaoInicial = regiaoRef.current;
    const feedInicial = feedRef.current;

    if (!regiaoInicial || !feedInicial) return;

    let desmontado = false;
    let animando = false;
    let redimensionamentoPendente = false;

    let animacaoAtual: Animation | null = null;

    const movimentoReduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function obterAlturaLinha(elemento: HTMLDivElement) {
      const estilo = window.getComputedStyle(elemento);

      return (
        Number.parseFloat(
          estilo.getPropertyValue("--terminal-line-height"),
        ) || 20
      );
    }

    function criarLinha(id: number) {
      const linha = document.createElement("div");

      const destaque =
        permitirDestaques &&
        id % INTERVALO_DESTAQUE === 0;

      const estendida =
        permitirDestaques &&
        !destaque &&
        id % INTERVALO_LINHA_ESTENDIDA === 3;

      linha.className = [
        "terminal-log-line",
        `terminal-log-line--${id % 5}`,
        ...(destaque ? ["terminal-log-line--highlight"] : []),
        ...(estendida ? ["terminal-log-line--extended"] : []),
      ].join(" ");

      linha.textContent = gerarLinhaLog(
        semente,
        id,
        permitirDestaques,
      );

      return linha;
    }

    function ajustarLinhas() {
      const regiao = regiaoRef.current;
      const feed = feedRef.current;

      if (!regiao || !feed) return;

      if (animando) {
        redimensionamentoPendente = true;
        return;
      }

      const alturaLinha = obterAlturaLinha(regiao);

      const quantidadeNecessaria = Math.max(
        1,
        Math.ceil(regiao.clientHeight / alturaLinha) + 1,
      );

      while (feed.children.length < quantidadeNecessaria) {
        const id = sequenciaRef.current++;

        feed.appendChild(criarLinha(id));
      }

      while (feed.children.length > quantidadeNecessaria) {
        feed.lastElementChild?.remove();
      }

      redimensionamentoPendente = false;
    }

    feedInicial.style.transform = "translate3d(0, 0, 0)";

    ajustarLinhas();

    const observador = new ResizeObserver(() => {
      ajustarLinhas();
    });

    observador.observe(regiaoInicial);

    function finalizarMovimento(animacao: Animation) {
      const feed = feedRef.current;

      if (desmontado || !feed) return;
      if (animacaoAtual !== animacao) return;

      feed.firstElementChild?.remove();

      feed.style.transform = "translate3d(0, 0, 0)";

      animacao.onfinish = null;
      animacao.cancel();

      animacaoAtual = null;
      animando = false;

      if (redimensionamentoPendente) {
        ajustarLinhas();
      }
    }

    function executarLog() {
      const regiao = regiaoRef.current;
      const feed = feedRef.current;

      if (!regiao || !feed || desmontado || animando) return;

      const alturaLinha = obterAlturaLinha(regiao);
      const id = sequenciaRef.current++;

      feed.appendChild(criarLinha(id));

      if (movimentoReduzido) {
        feed.firstElementChild?.remove();
        return;
      }

      animando = true;

      const duracao = intervalo * 0.94;

      const animacao = feed.animate(
        [
          {
            transform: "translate3d(0, 0, 0)",
          },
          {
            transform: `translate3d(0, -${alturaLinha}px, 0)`,
          },
        ],
        {
          duration: duracao,
          easing: "cubic-bezier(0.45, 0, 0.55, 1)",
          fill: "forwards",
        },
      );

      animacaoAtual = animacao;

      animacao.onfinish = () => {
        finalizarMovimento(animacao);
      };
    }

    const intervaloLogs = window.setInterval(
      executarLog,
      intervalo,
    );

    return () => {
      desmontado = true;

      window.clearInterval(intervaloLogs);
      observador.disconnect();

      if (animacaoAtual) {
        animacaoAtual.onfinish = null;
        animacaoAtual.cancel();
        animacaoAtual = null;
      }
    };
  }, [intervalo, semente, permitirDestaques]);

  return (
    <div
      ref={regiaoRef}
      className={`terminal-region ${classe}`}
    >
      <div
        ref={feedRef}
        className="terminal-feed"
      />
    </div>
  );
}

/* =========================================
   CAMPO DE TERMINAIS
========================================= */

function Terminais() {
  return (
    <div className="terminal-overlay" aria-hidden="true">
      <TerminalFluxo
        classe="terminal-main"
        intervalo={270}
        semente={101}
        permitirDestaques
      />

      <TerminalFluxo
        classe="terminal-secondary terminal-secondary--top-right"
        intervalo={320}
        semente={202}
      />

      <TerminalFluxo
        classe="terminal-secondary terminal-secondary--bottom-right"
        intervalo={340}
        semente={303}
      />
    </div>
  );
}

/* =========================================
   CENA PRINCIPAL
========================================= */

export default function Cena() {
  return (
    <div className="rasputin-scene">
      <Canvas
        frameloop="never"
        camera={{
          position: [0, 0, 7.8],
          fov: 42,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.25]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "default",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <color attach="background" args={["#08090A"]} />

        <LimitadorQuadros />

        <ambientLight intensity={0.22} />

        <pointLight
          position={[-2.8, 1.6, 3.2]}
          intensity={2.1}
          color={PALETA.vermelho}
          distance={9}
        />

        <pointLight
          position={[2, -1.5, 2.8]}
          intensity={1.6}
          color={PALETA.ambar}
          distance={8}
        />

        <EstruturaNucleo />

        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.19}
            luminanceThreshold={1.82}
            luminanceSmoothing={0.14}
            mipmapBlur
            radius={0.85}
            levels={5}
          />
        </EffectComposer>
      </Canvas>

      <Terminais />

      <style jsx global>{`
        .rasputin-scene {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .rasputin-scene canvas {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
        }

        .terminal-overlay {
          position: absolute;
          inset: 0;
          z-index: 3;

          overflow: hidden;
          pointer-events: none;

          font-family: var(--fonte-base-mono, monospace);

          mix-blend-mode: screen;
        }

        .terminal-region {
          position: absolute;
          display: block;

          overflow: hidden;

          background: transparent;
          border: none;
          box-shadow: none;

          --terminal-line-height: 22px;
        }

        .terminal-feed {
          display: flex;
          flex-direction: column;

          width: 100%;

          transform: translate3d(0, 0, 0);

          will-change: transform;
        }

        .terminal-log-line {
          box-sizing: border-box;

          display: block;
          flex: 0 0 var(--terminal-line-height);

          width: 100%;
          height: var(--terminal-line-height);
          min-height: var(--terminal-line-height);

          margin: 0;
          overflow: hidden;

          white-space: nowrap;
          text-overflow: clip;

          line-height: var(--terminal-line-height);
          font-weight: 500;

          color: rgba(217, 154, 53, 0.82);

          text-shadow:
            0 0 5px rgba(217, 154, 53, 0.2),
            0 0 12px rgba(217, 154, 53, 0.08);
        }

        .terminal-log-line--0 {
          opacity: 1;
          color: rgba(233, 183, 102, 0.98);
        }

        .terminal-log-line--1 {
          opacity: 0.82;
          color: rgba(217, 154, 53, 0.94);
        }

        .terminal-log-line--2 {
          opacity: 0.58;
          color: rgba(217, 154, 53, 0.84);
        }

        .terminal-log-line--3 {
          opacity: 0.9;
          color: rgba(233, 183, 102, 0.9);
        }

        .terminal-log-line--4 {
          opacity: 0.44;
          color: rgba(217, 154, 53, 0.76);
        }

        .terminal-log-line--extended {
          opacity: 0.94;

          color: rgba(233, 183, 102, 0.96);

          text-shadow:
            0 0 4px rgba(217, 154, 53, 0.25),
            0 0 10px rgba(217, 154, 53, 0.12);

          letter-spacing: 0.012em;
        }

        .terminal-log-line--highlight {
          color: rgba(233, 183, 102, 1);
          opacity: 1;

          text-shadow:
            0 0 5px rgba(233, 183, 102, 0.36),
            0 0 12px rgba(217, 154, 53, 0.2),
            0 0 22px rgba(217, 154, 53, 0.1);

          letter-spacing: 0.012em;
        }

        .terminal-main {
          top: 0;
          left: 0;

          z-index: 2;

          width: 95vw;
          height: 100vh;

          --terminal-line-height: 22px;

          opacity: 0.78;
        }

        .terminal-main .terminal-log-line {
          padding-left: 10px;
          padding-right: 10px;

          font-size: clamp(11px, 0.78vw, 14px);
          letter-spacing: 0.025em;
        }

        .terminal-secondary {
          z-index: 4;

          box-sizing: border-box;

          width: 25vw;
          height: 25vh;

          --terminal-line-height: 11px;

          opacity: 0.9;
        }

        .terminal-secondary .terminal-log-line {
          padding-left: 5px;
          padding-right: 5px;

          font-size: clamp(5px, 0.38vw, 7px);
          letter-spacing: 0.01em;
        }

        .terminal-secondary--top-right {
          top: 3vh;
          right: 3vw;
        }

        .terminal-secondary--bottom-right {
          bottom: 3vh;
          right: 3vw;
        }

        @media (max-width: 700px) {
          .terminal-main {
            --terminal-line-height: 19px;
            opacity: 0.7;
          }

          .terminal-main .terminal-log-line {
            padding-left: 5px;
            font-size: 9px;
          }

          .terminal-secondary {
            width: 25vw;
            height: 25vh;

            --terminal-line-height: 9px;

            opacity: 0.84;
          }

          .terminal-secondary .terminal-log-line {
            padding-left: 3px;
            font-size: 5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .terminal-feed {
            transform: none !important;
            will-change: auto;
          }
        }
      `}</style>
    </div>
  );
}