import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a VATEK | Empresa de Tecnologia em Moçambique" },
      {
        name: "description",
        content:
          "A VATEK é uma empresa de tecnologia em Moçambique focada em websites, cibersegurança, IA e infraestrutura digital.",
      },
      { property: "og:title", content: "Sobre a VATEK" },
      {
        property: "og:description",
        content:
          "Conheça a VATEK — equipa especializada em tecnologia, segurança e inovação digital em Moçambique.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Sobre nós"
            title={<>Construímos o <span className="bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block">futuro digital</span> de Moçambique</>}
            description="A VATEK é uma empresa de tecnologia que combina engenharia, design e segurança para entregar soluções modernas a empresas que querem crescer."
          />
          <div className="mt-8">
            <BrutalLink to="/contacto" variant="primary" size="lg">
              Trabalhar connosco <ArrowRight size={18} />
            </BrutalLink>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, t: "Missão", d: "Acelerar o crescimento das empresas com tecnologia segura e inovadora." },
            { icon: Eye, t: "Visão", d: "Ser referência em soluções digitais e cibersegurança em Moçambique." },
            { icon: Heart, t: "Valores", d: "Excelência, transparência, segurança e foco em resultados reais." },
          ].map((v) => (
            <div key={v.t} className="bg-background brutal-border-thick brutal-shadow p-8">
              <v.icon size={32} className="mb-4" />
              <h3 className="text-2xl mb-2">{v.t}</h3>
              <p className="text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <SectionHeading
            eyebrow="Como pensamos"
            title="Engenharia + Segurança + Design"
            description="A nossa abordagem combina três pilares essenciais para criar produtos digitais que duram."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Engenharia sólida", d: "Código limpo, escalável e mantido com as melhores práticas." },
              { n: "02", t: "Segurança em primeiro", d: "Cibersegurança incorporada em cada camada do projeto." },
              { n: "03", t: "Design com propósito", d: "Interfaces claras, rápidas e focadas em conversão." },
            ].map((p) => (
              <div key={p.n} className="brutal-border-thick brutal-shadow p-6 bg-secondary">
                <div className="font-mono text-3xl text-muted-foreground mb-2">{p.n}</div>
                <h3 className="text-xl mb-2">{p.t}</h3>
                <p className="text-sm text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
