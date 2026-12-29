
export const areasAtuacaoRodape = [
  "CODE",
  "DESIGN",
  "SYSTEMS",
  "MOTION",
] as const;

export const linksNavegacaoRodape = [
  { codigo: "01", rotulo: "PROJECTS", endereco: "/projects/" },
  { codigo: "02", rotulo: "ABOUT", endereco: "/about/" },
  { codigo: "03", rotulo: "CONTACT", endereco: "/contact/" },
  { codigo: "AR", rotulo: "HOME", endereco: "/" },
] as const;

export const informacoesRodape = [
  {
    rotulo: "COPYRIGHT",
    valor: "© 2026 ARTHUR DC RAMOS",
  },
  {
    rotulo: "LOCATION",
    valor: "SÃO PAULO / BR",
  },
  {
    rotulo: "DEVELOPMENT",
    valor: "DESIGNED & DEVELOPED BY AR",
  },
  {
    rotulo: "TRANSMISSION",
    valor: "END OF TRANSMISSION",
    destaque: true,
  },
] as const;
