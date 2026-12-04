
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#08090B]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center sm:px-10 lg:px-16">

        <div>
          <p className="font-mono text-[10px] tracking-[0.15em] text-white/60">
            ARTHUR D. RAMOS
          </p>

          <p className="mt-2 font-mono text-[9px] tracking-widest text-white/30">
            SOFTWARE · DESIGN · SYSTEMS
          </p>
        </div>

        <div className="flex flex-wrap gap-5 font-mono text-[9px] tracking-widest text-white/40">
          <Link href="/projects/" className="hover:text-[#D99A42]">
            PROJECTS
          </Link>

          <Link href="/about/" className="hover:text-[#D99A42]">
            ABOUT
          </Link>

          <Link href="/contact/" className="hover:text-[#D99A42]">
            CONTACT
          </Link>
        </div>

        <p className="font-mono text-[9px] text-white/30">
          © 2026 · PERSONAL PORTFOLIO
        </p>

      </div>
    </footer>
  );
}
