
export type PaginaAtiva =
  | "home"
  | "projects"
  | "about"
  | "contact";

export type SecaoMenuAberta =
  | "navegacao"
  | "redes"
  | "contato"
  | null;

export type NomeIconeCabecalho =
  | "github"
  | "linkedin"
  | "behance"
  | "email"
  | "whatsapp";

export interface ItemNavegacao {
  rotulo: string;
  endereco: string;
  pagina: PaginaAtiva;
}

export interface ItemExternoCabecalho {
  rotulo: string;
  endereco: string;
  icone: NomeIconeCabecalho;
  descricao?: string;
  abrirEmNovaAba?: boolean;
}

export const itensNavegacao: ItemNavegacao[] = [
  { rotulo: "HOME", endereco: "/", pagina: "home" },
  { rotulo: "PROJECTS", endereco: "/projects/", pagina: "projects" },
  { rotulo: "ABOUT", endereco: "/about/", pagina: "about" },
  { rotulo: "CONTACT", endereco: "/contact/", pagina: "contact" },
];

export const redesSociais: ItemExternoCabecalho[] = [
  {
    rotulo: "GitHub",
    endereco: "https://github.com/ArthurDCRamos",
    icone: "github",
    abrirEmNovaAba: true,
  },
  {
    rotulo: "LinkedIn",
    endereco: "https://www.linkedin.com/in/arthur-das-chagas-ramos-b28597203/",
    icone: "linkedin",
    abrirEmNovaAba: true,
  },
  {
    rotulo: "Behance",
    endereco: "https://www.behance.net/arthurdascha",
    icone: "behance",
    abrirEmNovaAba: true,
  },
];

export const canaisContato: ItemExternoCabecalho[] = [
  {
    rotulo: "Gmail",
    endereco: "mailto:arthurdc.ramos@gmail.com",
    icone: "email",
    descricao: "Enviar e-mail para arthurdc.ramos@gmail.com",
  },
  {
    rotulo: "Outlook",
    endereco: "mailto:arthurdc_ramos@hotmail.com",
    icone: "email",
    descricao: "Enviar e-mail para arthurdc_ramos@hotmail.com",
  },
  {
    rotulo: "WhatsApp",
    endereco: "https://wa.me/5511939264421",
    icone: "whatsapp",
    descricao: "Entrar em contato pelo WhatsApp",
    abrirEmNovaAba: true,
  },
];
