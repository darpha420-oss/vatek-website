import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background border-t-4 border-foreground mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[var(--cyan-neo)] text-foreground flex items-center justify-center font-display text-lg border-2 border-background">
              V
            </div>
            <span className="font-display text-2xl">VATEK</span>
          </div>
          <p className="mt-6 max-w-md text-background/80">
            Empresa de tecnologia em Moçambique. Criamos websites profissionais,
            soluções de cibersegurança e infraestrutura digital para empresas
            que querem crescer.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#" aria-label="LinkedIn" className="brutal-border-thick border-background p-3 hover:bg-[var(--cyan-neo)] hover:text-foreground transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="brutal-border-thick border-background p-3 hover:bg-[var(--cyan-neo)] hover:text-foreground transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="brutal-border-thick border-background p-3 hover:bg-[var(--cyan-neo)] hover:text-foreground transition-colors">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg mb-4 text-[var(--cyan-neo)]">Navegação</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-[var(--cyan-neo)]">Início</Link></li>
            <li><Link to="/servicos" className="hover:text-[var(--cyan-neo)]">Serviços</Link></li>
            <li><Link to="/solucoes" className="hover:text-[var(--cyan-neo)]">Soluções</Link></li>
            <li><Link to="/blog" className="hover:text-[var(--cyan-neo)]">Blog</Link></li>
            <li><Link to="/sobre" className="hover:text-[var(--cyan-neo)]">Sobre</Link></li>
            <li><Link to="/contacto" className="hover:text-[var(--cyan-neo)]">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg mb-4 text-[var(--cyan-neo)]">Contactos</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0" />
              <a href="mailto:geral@vatek.co.mz" className="hover:text-[var(--cyan-neo)]">geral@vatek.co.mz</a>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <a href="tel:+258875740709" className="hover:text-[var(--cyan-neo)]">+258 87 574 0709</a>
                <a href="tel:+258873432629" className="hover:text-[var(--cyan-neo)]">+258 87 343 2629</a>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>Maputo, Moçambique</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-background/20">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 flex flex-col md:flex-row gap-2 justify-between text-xs text-background/60">
          <p>© {new Date().getFullYear()} VATEK. Todos os direitos reservados.</p>
          <p>Soluções tecnológicas, cibersegurança e websites em Moçambique.</p>
        </div>
      </div>
    </footer>
  );
}
