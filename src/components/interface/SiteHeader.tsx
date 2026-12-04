
import Link from "next/link";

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
      ? "absolute inset-x-0 top-0 border-white/10"
      : "relative border-b border-white/10";

  return (
    <header className={`z-30 w-full border-b ${position}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6 sm:px-10 lg:px-16">

        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Arthur D. Ramos - Home"
        >
          <span className="text-3xl text-[#D99A42]">
            ∩
          </span>

          <span>
            <span className="block text-sm font-semibold tracking-[0.16em]">
              ARTHUR D. RAMOS
            </span>

            <span className="mt-1 block font-mono text-[8px] tracking-[0.2em] text-white/40">
              SOFTWARE · DESIGN · SYSTEMS
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 sm:gap-6"
        >
          {navigation.map((item) => {
            const active = activePage === item.id;

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`
                  font-mono text-[9px] tracking-[0.1em] transition-colors sm:text-[10px]
                  ${
                    active
                      ? "text-[#D99A42]"
                      : "text-white/50 hover:text-white"
                  }
                `}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
