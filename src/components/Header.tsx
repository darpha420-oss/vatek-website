import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BrutalLink } from "./BrutalButton";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Início" },
  { to: "/servicos", label: "Serviços" },
  { to: "/solucoes", label: "Soluções" },
  { to: "/blog", label: "Blog" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b-4 border-foreground">
      <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" aria-label="VATEK - Início">
          <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center font-display text-lg brutal-shadow-sm border-2 border-foreground group-hover:bg-[var(--cyan-neo)] group-hover:text-foreground transition-colors">
            V
          </div>
          <span className="font-display text-2xl tracking-tight">VATEK</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 font-display text-sm uppercase tracking-wide hover:bg-foreground hover:text-background transition-colors"
              activeProps={{ className: "bg-[var(--cyan-neo)] text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <BrutalLink to="/contacto" variant="cyan" size="md">
            Solicitar Proposta
          </BrutalLink>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden brutal-border-thick bg-background p-2 brutal-shadow-sm"
          aria-label="Abrir menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t-4 border-foreground bg-background">
          <nav className="px-4 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 font-display text-base uppercase brutal-border-thick"
                activeProps={{ className: "bg-[var(--cyan-neo)]" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <BrutalLink to="/contacto" variant="primary" size="md" className="mt-2">
              Solicitar Proposta
            </BrutalLink>
          </nav>
        </div>
      )}
    </header>
  );
}
