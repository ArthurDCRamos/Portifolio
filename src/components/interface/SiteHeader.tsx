
"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

export type ActivePage = "home" | "projects" | "about" | "contact";

interface SiteHeaderProps {
  activePage: ActivePage;
  variant?: "overlay" | "solid";
}

type DropdownSection = "nav" | "network" | "contact" | null;

type HeaderIconName =
  | "github"
  | "linkedin"
  | "behance"
  | "mail"
  | "whatsapp";

// ============================================================
// DATA
// ============================================================

const navigation: {
  label: string;
  href: string;
  id: ActivePage;
}[] = [
  { label: "HOME", href: "/", id: "home" },
  { label: "PROJECTS", href: "/projects/", id: "projects" },
  { label: "ABOUT", href: "/about/", id: "about" },
  { label: "CONTACT", href: "/contact/", id: "contact" },
];

interface ExternalItem {
  label: string;
  href: string;
  icon: HeaderIconName;
  description?: string;
  newTab?: boolean;
}

const networks: ExternalItem[] = [
  {
    label: "GitHub",
    href: "https://github.com/ArthurDCRamos",
    icon: "github",
    newTab: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arthur-das-chagas-ramos-b28597203/",
    icon: "linkedin",
    newTab: true,
  },
  {
    label: "Behance",
    href: "https://www.behance.net/arthurdascha",
    icon: "behance",
    newTab: true,
  },
];

const contacts: ExternalItem[] = [
  {
    label: "Gmail",
    href: "mailto:arthurdc.ramos@gmail.com",
    icon: "mail",
    description: "Enviar e-mail para arthurdc.ramos@gmail.com",
  },
  {
    label: "Outlook",
    href: "mailto:arthurdc_ramos@hotmail.com",
    icon: "mail",
    description: "Enviar e-mail para arthurdc_ramos@hotmail.com",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5511939264421",
    icon: "whatsapp",
    description: "Entrar em contato pelo WhatsApp",
    newTab: true,
  },
];

// ============================================================
// REUSABLE DROPDOWN
// ============================================================

interface HeaderDropdownProps {
  label: string;
  code: string;
  isOpen: boolean;
  panelId: string;
  onToggle: () => void;
  wrapperClassName: string;
  buttonGap?: string;
  labelClassName?: string;
  panelClassName: string;
  children: ReactNode;
}

function HeaderDropdown({
  label,
  code,
  isOpen,
  panelId,
  onToggle,
  wrapperClassName,
  buttonGap = "gap-2",
  labelClassName = "terminal-label",
  panelClassName,
  children,
}: HeaderDropdownProps) {
  return (
    <div className={`relative flex items-stretch ${wrapperClassName}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        aria-haspopup="true"
        className={`
          terminal-cell
          w-full
          flex items-center justify-between ${buttonGap}
          cursor-pointer
          transition-colors
          ${
            isOpen
              ? "bg-graphite/70"
              : "hover:bg-graphite/45"
          }
        `}
      >
        <span className={labelClassName}>
          {label} / {code}
        </span>

        <span className="terminal-label shrink-0">
          {isOpen ? "[-]" : "[+]"}
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          className={`
            terminal-frame
            absolute top-full z-40
            bg-obsidian/95
            terminal-cell
            shadow-[8px_8px_0_rgba(0,0,0,0.40)]
            ${panelClassName}
          `}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ============================================================
// REUSABLE EXTERNAL LINK
// ============================================================

function HeaderExternalLink({
  item,
  onNavigate,
}: {
  item: ExternalItem;
  onNavigate: () => void;
}) {
  return (
    <a
      href={item.href}
      target={item.newTab ? "_blank" : undefined}
      rel={item.newTab ? "noopener noreferrer" : undefined}
      aria-label={item.description ?? `Abrir ${item.label}`}
      title={item.description ?? item.label}
      onClick={onNavigate}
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
        <HeaderIcon name={item.icon} />
      </span>

      <span
        className="
          font-sans text-xs
          text-warm-ash/65
          transition-colors
          group-hover:text-warm-ash
        "
      >
        {item.label}
      </span>
    </a>
  );
}

// ============================================================
// ICON SYSTEM
// ============================================================

function HeaderIcon({ name }: { name: HeaderIconName }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-4 w-4",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "github":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.323 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.553 3.296-1.23 3.296-1.23.654 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.805 5.623-5.475 5.922.43.37.814 1.102.814 2.222 0 1.605-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 .02-4.12 2.06 2.06 0 0 1-.02 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
        </svg>
      );

    case "behance":
      return (
        <svg {...common}>
          <text
            x="12"
            y="17"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="currentColor"
            stroke="none"
          >
            Bē
          </text>
        </svg>
      );

    case "whatsapp":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12.04 2a9.86 9.86 0 0 0-8.48 14.89L2.1 22l5.24-1.38A9.86 9.86 0 1 0 12.04 2Zm0 17.9a8.02 8.02 0 0 1-4.09-1.12l-.29-.17-3.05.8.82-2.97-.19-.31a8.03 8.03 0 1 1 6.8 3.77Zm4.4-6.02c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.24 1.02.39 1.37.5.58.18 1.11.15 1.53.09.47-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      );

    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="0" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );

    default:
      return null;
  }
}

// ============================================================
// MAIN HEADER
// ============================================================

export default function SiteHeader({
  activePage,
  variant = "solid",
}: SiteHeaderProps) {
  const [openSection, setOpenSection] =
    useState<DropdownSection>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const headerId = useId();

  const dropdownIds = {
    nav: `${headerId}-dropdown-nav`,
    network: `${headerId}-dropdown-network`,
    contact: `${headerId}-dropdown-contact`,
  };

  const toggleSection = (section: Exclude<DropdownSection, null>) => {
    setOpenSection((prev) =>
      prev === section ? null : section
    );
  };

  const closeDropdown = () => {
    setOpenSection(null);
  };

 // ==========================================================
  // INTERACTION CONTROL
  // ==========================================================

  useEffect(() => {
    if (!openSection) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenSection(null);
      }
    }

    function handlePointerDown(e: PointerEvent) {
      if (
        headerRef.current &&
        e.target instanceof Node &&
        !headerRef.current.contains(e.target)
      ) {
        setOpenSection(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openSection]);

  // ==========================================================
  // HEADER HEIGHT SYNC
  // ==========================================================

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeight = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${el.offsetHeight}px`
      );
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // ==========================================================
  // LAYOUT
  // ==========================================================

  const position =
    variant === "overlay"
      ? "absolute inset-x-0 top-0"
      : "relative";

  return (
    <header
      ref={headerRef}
      className={`z-30 w-full ${position}`}
    >
      {/* TERMINAL FRAME */}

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
        {/* Cantoneiras inferiores */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -left-px z-10 h-2 w-2 border-b-2 border-l-2 border-machine-grey/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -right-px z-10 h-2 w-2 border-b-2 border-r-2 border-machine-grey/80"
        />
        {/* IDENTITY */}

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
        

        {/* INFORMATION SYSTEM (alinhado na metade direita do grid 12 no lg) */}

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
          {/* NAVIGATION */}

          <HeaderDropdown
            label="NAV"
            code="01"
            isOpen={openSection === "nav"}
            panelId={dropdownIds.nav}
            onToggle={() => toggleSection("nav")}
            wrapperClassName="
              col-span-2
              md:col-span-2
              lg:col-span-2
              border-x border-machine-grey/25
            "
            panelClassName="left-[-1px] right-[-1px]"
          >
            <nav
              aria-label="Main navigation"
              className="grid grid-cols-1 gap-2.5"
            >
              {navigation.map((item) => {
                const active = activePage === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeDropdown}
                    className={`
                      terminal-link
                      flex w-fit items-center gap-2
                      ${
                        active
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
                          active
                            ? "bg-industrial-amber"
                            : "bg-transparent"
                        }
                      `}
                    />

                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </HeaderDropdown>

          {/* NETWORK */}

          <HeaderDropdown
            label="NETWORK"
            code="02"
            isOpen={openSection === "network"}
            panelId={dropdownIds.network}
            onToggle={() => toggleSection("network")}
            wrapperClassName="
              col-span-1
              md:col-span-2
              lg:col-span-2
              border-x border-machine-grey/25
            "
            buttonGap="gap-1.5"
            labelClassName="terminal-label min-w-0 truncate"
            panelClassName="
              right-[-1px]
              left-auto md:left-[-1px]
              min-w-[180px]
            "
          >
            <div className="flex flex-col gap-2">
              {networks.map((item) => (
                <HeaderExternalLink
                  key={item.label}
                  item={item}
                  onNavigate={closeDropdown}
                />
              ))}
            </div>
          </HeaderDropdown>

          {/* CONTACT */}

          <HeaderDropdown
            label="CONTACT"
            code="03"
            isOpen={openSection === "contact"}
            panelId={dropdownIds.contact}
            onToggle={() => toggleSection("contact")}
            wrapperClassName="
              col-span-1
              md:col-span-2
              lg:col-span-2
              border-x border-machine-grey/30
            "
            buttonGap="gap-1.5"
            labelClassName="terminal-label min-w-0 truncate"
            panelClassName="
              right-[-1px]
              left-auto md:left-[-1px]
              min-w-[180px]
            "
          >
            <div className="flex flex-col gap-2">
              {contacts.map((item) => (
                <HeaderExternalLink
                  key={item.label}
                  item={item}
                  onNavigate={closeDropdown}
                />
              ))}
            </div>
          </HeaderDropdown>
        </div>
      </div>
    </header>
  );
}
