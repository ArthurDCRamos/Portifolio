import * as THREE from "three";

// Paleta e parametros centrais da entidade neural.
export const PALETA = {
  fundo: "#08090B",
  ambar: "#C18A3D",
  vermelho: "#A52A25",
  claro: "#F0D7A5",
};

export const COR_AMBAR = new THREE.Color(1.45, 0.58, 0.16);
export const COR_VERMELHO = new THREE.Color(1.25, 0.15, 0.055);
export const COR_CLARA = new THREE.Color(1.20, 0.82, 0.48);

export const QUANTIDADE_NOS = 340;
export const QUANTIDADE_CONEXOES = 340;
export const QUANTIDADE_PARTICULAS = 340;

// Distribuição visual das conexões.
export const PROPORCAO_LINHAS_SIGNAL = 0.15;
export const PROPORCAO_LINHAS_HOT = 0.04;

export const LIMITE_AFASTAMENTO_NOS = 0.20;

// Espessura das conexões da rede, em pixels.
export const ESPESSURA_LINHAS_REDE = 2.0;

export const LIMITE_PARTICULAS_FLUXO = 340;
export const QUANTIDADE_GRUPOS_DISSOLUCAO = 8;
export const BRASAS_POR_GRUPO = 20;
export const DURACAO_CICLO_DISSOLUCAO = 18;
export const ESCALA_TEMPO_MOVIMENTO_NOS = 0.15;
export const QUANTIDADE_NOS_PRINCIPAIS = 220;

// Controle de desempenho e recuperacao do contexto WebGL.
export const FPS_MAXIMO = 60;
export const INTERVALO_QUADRO_MS = 1000 / FPS_MAXIMO;
export const ALVO_NUCLEO = new THREE.Vector3(0, 0, 0);
export const FORCA_ATRACAO_NUCLEO = 0.92;
export const VELOCIDADE_ATRACAO_NUCLEO = 0.85;
export const CICLO_DISSOLUCAO_GLSL = DURACAO_CICLO_DISSOLUCAO.toFixed(1);
export const TEMPO_INATIVIDADE_MS = 60000;
export const TEMPO_RECUPERACAO_CONTEXTO_MS = 1500;

export function gerarSemente(indice: number): number {
  const valor = Math.sin(indice * 127.1 + 311.7) * 43758.5453123;
  return valor - Math.floor(valor);
}
