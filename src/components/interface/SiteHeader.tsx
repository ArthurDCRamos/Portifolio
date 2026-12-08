
import Link from "next/link";
import Image from "next/image";

export type ActivePage =
  | "home"
  | "projects"
  | "about"
  | "contact";

interface SiteHeaderProps {
  activePage: ActivePage;
  variant?: "overlay" | "solid";
}

const navigation = [
  { label: "HOME", href: "/", id: "home" },
  { label: "PROJECTS", href: "/projects/", id: "projects" },
  { label: "ABOUT", href: "/about/", id: "about" },
  { label: "CONTACT", href: "/contact/", id: "contact" },
] as const;

export default function SiteHeader({
  activePage,
  variant = "solid",
}: SiteHeaderProps) {
  const position =
    variant === "overlay"
      ? "absolute inset-x-0 top-0"
      : "relative";

  return (
    <header className={`z-30 w-full ${position}`}>

      {/* TERMINAL FRAME */}
      <div className="
        portfolio-grid
        relative
        border border-machine-grey/25
        bg-transparent
        grid-cols-4
        md:grid-cols-8
        lg:grid-cols-12
        items-stretch
        py-0
      ">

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
            hover:bg-graphite/40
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
            className="
              h-9 w-9
              shrink-0
              object-contain
            "
          />

          <span className="flex min-w-0 flex-col gap-1">

            <span className="
              font-display
              text-sm font-semibold
              tracking-[0.12em]
              text-warm-ash
              transition-colors
              group-hover:text-industrial-amber
            ">
              ARTHUR DC RAMOS
            </span>

            <span className="terminal-meta">
              SOFTWARE · DESIGN · SYSTEMS
            </span>

          </span>

        </Link>

        {/* INFORMATION SYSTEM */}
        <div className="
          col-span-4
          md:col-span-5
          lg:col-span-8
          grid grid-cols-4
          md:grid-cols-5
          lg:grid-cols-8
        ">

          {/* NAVIGATION */}
          <div className="
            col-span-2
            md:col-span-2
            lg:col-span-3
            terminal-cell
            flex flex-col gap-3
            border-r border-machine-grey/25
          ">

            <span className="terminal-label">
              NAV / 01
            </span>

            <nav
              aria-label="Main navigation"
              className="grid grid-cols-1 gap-2"
            >

              {navigation.map((item) => {
                const active = activePage === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`
                      terminal-link
                      w-fit
                      ${
                        active
                          ? "text-industrial-amber"
                          : "text-warm-ash/55 hover:text-warm-ash"
                      }
                    `}
                  >
                    <span
                      className={`
                        h-1 w-1 shrink-0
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

          </div>

          {/* DISCIPLINES */}
          <div className="
            col-span-2
            md:col-span-3
            lg:col-span-2
            terminal-cell
            flex flex-col gap-3
            lg:border-r border-machine-grey/25
          ">

            <span className="terminal-label">
              DISCIPLINES / 02
            </span>

            <div className="flex flex-col gap-2">

              <span className="text-xs font-sans text-warm-ash/65">
                Software
              </span>

              <span className="text-xs font-sans text-warm-ash/65">
                Engineering
              </span>

              <span className="text-xs font-sans text-warm-ash/65">
                Visual Design
              </span>

            </div>

          </div>

          {/* RESEARCH */}
          <div className="
            hidden lg:flex
            lg:col-span-3
            terminal-cell
            flex-col gap-3
          ">

            <span className="terminal-label">
              RESEARCH / 03
            </span>

            <div className="flex flex-col gap-2">

              <span className="text-xs font-sans text-warm-ash/65">
                Artificial Intelligence
              </span>

              <span className="text-xs font-sans text-warm-ash/65">
                Automation
              </span>

              <span className="text-xs font-sans text-warm-ash/65">
                Computational Systems
              </span>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}
