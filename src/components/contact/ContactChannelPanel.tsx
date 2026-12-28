"use client";

import { useState } from "react";

type Channel = "whatsapp" | "email";

const CONTACT_CONFIG = {
  whatsappRaw: "5511939264421", // DDI + DDD + número (só dígitos)
  whatsappDisplay: "+55 11 93926-4421",
  emailPrimary: "arthurdc.ramos@gmail.com",
  emailSecondary: "arthurdc_ramos@hotmail.com", // 2º e-mail para o mailto:
};

export default function ContactChannelPanel() {
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const copyValue = async (value: string, key: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      // Ignora se o navegador bloquear clipboard
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      sender ? `Nome: ${sender}` : null,
      subject ? `Assunto: ${subject}` : null,
      body.trim() ? `\n${body.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `https://wa.me/${CONTACT_CONFIG.whatsappRaw}?text=${encodeURIComponent(text)}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const recipients = [CONTACT_CONFIG.emailPrimary, CONTACT_CONFIG.emailSecondary]
      .filter(Boolean)
      .join(",");

    const mailSubject =
      subject.trim() || (sender.trim() ? `Contato - ${sender.trim()}` : "Contato via Portfólio");

    const mailBody = [
      sender.trim() ? `De: ${sender.trim()}` : null,
      "",
      body.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.location.href = `mailto:${encodeURIComponent(recipients)}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  return (
    <div className="terminal-cell flex flex-1 flex-col justify-between gap-6">
      {/* Cabeçalho + Switch que alterna com display:none */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="terminal-label">CONNECTION NODE</span>
          <span className="terminal-meta">DIRECT DISPATCH</span>
        </div>

        <div className="grid grid-cols-2 border border-industrial-amber/50">
          <button
            type="button"
            onClick={() => setChannel("whatsapp")}
            className={`px-3 py-2 font-mono text-[10px] tracking-widest transition-colors ${
              channel === "whatsapp"
                ? "bg-industrial-amber font-medium text-obsidian"
                : "bg-transparent text-warm-ash/60 hover:text-warm-ash"
            }`}
          >
            WHATSAPP
          </button>

          <button
            type="button"
            onClick={() => setChannel("email")}
            className={`border-l border-industrial-amber/50 px-3 py-2 font-mono text-[10px] tracking-widest transition-colors ${
              channel === "email"
                ? "bg-industrial-amber font-medium text-obsidian"
                : "bg-transparent text-warm-ash/60 hover:text-warm-ash"
            }`}
          >
            EMAIL (2X)
          </button>
        </div>

        {/* Acesso direto: copiar número ou e-mail */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => copyValue(CONTACT_CONFIG.whatsappDisplay, "phone")}
            className="flex items-center justify-between border border-industrial-amber/30 bg-obsidian/70 px-3 py-2 text-left font-mono text-[10px] tracking-wider text-warm-ash/80 hover:border-industrial-amber"
          >
            <span className="truncate">{CONTACT_CONFIG.whatsappDisplay}</span>
            <span className="ml-2 shrink-0 text-industrial-amber">
              {copied === "phone" ? "COPIED" : "COPY"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => copyValue(CONTACT_CONFIG.emailPrimary, "email")}
            className="flex items-center justify-between border border-industrial-amber/30 bg-obsidian/70 px-3 py-2 text-left font-mono text-[10px] tracking-wider text-warm-ash/80 hover:border-industrial-amber"
          >
            <span className="truncate">{CONTACT_CONFIG.emailPrimary}</span>
            <span className="ml-2 shrink-0 text-industrial-amber">
              {copied === "email" ? "COPIED" : "COPY"}
            </span>
          </button>
        </div>
      </div>

      {/* PAINEL WHATSAPP (display: none quando inativo) */}
      <form
        onSubmit={handleWhatsAppSubmit}
        style={{ display: channel === "whatsapp" ? "flex" : "none" }}
        className="flex-col gap-3"
      >
        <input
          type="text"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          placeholder="Seu nome ou empresa"
          className="border border-industrial-amber/40 bg-obsidian px-3 py-2 font-mono text-[11px] text-warm-ash placeholder:text-warm-ash/35 focus:border-industrial-amber focus:outline-none"
        />

        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Assunto (opcional)"
          className="border border-industrial-amber/40 bg-obsidian px-3 py-2 font-mono text-[11px] text-warm-ash placeholder:text-warm-ash/35 focus:border-industrial-amber focus:outline-none"
        />

        <textarea
          rows={4}
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Mensagem para o WhatsApp..."
          className="resize-none border border-industrial-amber/40 bg-obsidian px-3 py-2 font-mono text-[11px] text-warm-ash placeholder:text-warm-ash/35 focus:border-industrial-amber focus:outline-none"
        />

        <button
          type="submit"
          className="border border-industrial-amber bg-industrial-amber px-3 py-2.5 font-mono text-[10px] font-medium tracking-widest text-obsidian transition-opacity hover:opacity-90"
        >
          SEND WHATSAPP
        </button>
      </form>

      {/* PAINEL EMAIL (display: none quando inativo, envia para os 2 via mailto) */}
      <form
        onSubmit={handleEmailSubmit}
        style={{ display: channel === "email" ? "flex" : "none" }}
        className="flex-col gap-3"
      >
        <input
          type="text"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          placeholder="Seu nome ou empresa"
          className="border border-industrial-amber/40 bg-obsidian px-3 py-2 font-mono text-[11px] text-warm-ash placeholder:text-warm-ash/35 focus:border-industrial-amber focus:outline-none"
        />

        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Assunto do e-mail"
          className="border border-industrial-amber/40 bg-obsidian px-3 py-2 font-mono text-[11px] text-warm-ash placeholder:text-warm-ash/35 focus:border-industrial-amber focus:outline-none"
        />

        <textarea
          rows={4}
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Mensagem para os e-mails..."
          className="resize-none border border-industrial-amber/40 bg-obsidian px-3 py-2 font-mono text-[11px] text-warm-ash placeholder:text-warm-ash/35 focus:border-industrial-amber focus:outline-none"
        />

        <button
          type="submit"
          className="border border-industrial-amber bg-transparent px-3 py-2.5 font-mono text-[10px] font-medium tracking-widest text-industrial-amber transition-colors hover:bg-industrial-amber hover:text-obsidian"
        >
          SEND EMAIL
        </button>
      </form>

      <div className="border-t border-industrial-amber/40 pt-4">
        <span className="terminal-meta">
          {channel === "whatsapp" ? "MODE / WHATSAPP READY" : "MODE / DUAL MAILTO READY"}
        </span>
      </div>
    </div>
  );
}