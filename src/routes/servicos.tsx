import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  MonitorSmartphone,
  ShieldCheck,
  BrainCircuit,
  ServerCog,
  ArrowRight,
  Check,
  Globe,
  ShoppingCart,
  Lock,
  Radar,
  AlertTriangle,
  Bot,
  BarChart3,
  Sparkles,
  Database,
  HeadphonesIcon,
  Cloud,
} from "lucide-react";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços — Websites, Cibersegurança e IA | VATEK" },
      {
        name: "description",
        content:
          "Serviços VATEK: criação de websites profissionais, cibersegurança, inteligência artificial e infraestrutura IT em Moçambique.",
      },
      { property: "og:title", content: "Serviços VATEK — Tecnologia para empresas" },
      {
        property: "og:description",
        content:
          "Websites, cibersegurança, IA e infraestrutura IT para empresas em Moçambique.",
      },
      {
        name: "keywords",
        content:
          "criação de websites profissionais, cibersegurança em Moçambique, inteligência artificial empresas, infraestrutura IT",
      },
    ],
  }),
  component: ServicesPage,
});

type Service = {
  id: string;
  icon: typeof MonitorSmartphone;
  color: string;
  title: string;
  intro: string;
  page?: string;
  pageLabel?: string;
  items: { icon: typeof Globe; t: string; d: string }[];
};

const services: Service[] = [
  {
    id: "websites",
    icon: MonitorSmartphone,
    color: "bg-[var(--cyan-neo)]",
    title: "Criação de Websites",
    page: "/websites-mocambique",
    pageLabel: "Criação de Websites em Moçambique",
    intro:
      "Websites profissionais, rápidos e otimizados para conversão e SEO em Moçambique.",
    items: [
      { icon: Globe, t: "Websites empresariais", d: "Sites institucionais modernos com foco em credibilidade." },
      { icon: ShoppingCart, t: "E-commerce", d: "Lojas online completas com pagamentos integrados." },
      { icon: Sparkles, t: "Landing pages", d: "Páginas de campanha de alta conversão." },
    ],
  },
  {
    id: "ciberseguranca",
    icon: ShieldCheck,
    color: "bg-[var(--green-neo)]",
    title: "Cibersegurança",
    page: "/ciberseguranca-mocambique",
    pageLabel: "Cibersegurança em Moçambique",
    intro:
      "Protegemos a sua empresa contra ameaças digitais com monitorização e análise contínuas.",
    items: [
      { icon: Radar, t: "Monitorização SOC", d: "Acompanhamento 24/7 de eventos e ameaças." },
      { icon: Lock, t: "Proteção contra ataques", d: "Firewall, anti-DDoS e resposta a incidentes." },
      { icon: AlertTriangle, t: "Análise de vulnerabilidades", d: "Pentests e auditorias técnicas regulares." },
    ],
  },
  {
    id: "ia",
    icon: BrainCircuit,
    color: "bg-background",
    title: "Inteligência Artificial",
    page: "/inteligencia-artificial-mocambique",
    pageLabel: "Inteligência Artificial em Moçambique",
    intro:
      "Automação e dados ao serviço do seu negócio: menos esforço, mais resultados.",
    items: [
      { icon: Bot, t: "Automação de processos", d: "Robôs e fluxos para tarefas repetitivas." },
      { icon: BarChart3, t: "Análise de dados", d: "Dashboards inteligentes para decisões rápidas." },
      { icon: Sparkles, t: "Soluções inteligentes", d: "Chatbots, recomendação e visão computacional." },
    ],
  },
  {
    id: "it",
    icon: ServerCog,
    color: "bg-foreground text-background",
    title: "IT & Infraestrutura",
    page: "/it-infraestrutura-mocambique",
    pageLabel: "IT & Infraestrutura em Moçambique",
    intro:
      "Redes, servidores, cloud e suporte para manter a sua operação sempre online.",
    items: [
      { icon: Database, t: "Redes e servidores", d: "Infraestrutura escalável e segura." },
      { icon: Cloud, t: "Cloud", d: "Migração e gestão de ambientes cloud modernos." },
      { icon: HeadphonesIcon, t: "Suporte técnico", d: "Assistência contínua para a sua equipa." },
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Serviços"
            title={<>Soluções completas em <span className="bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block">tecnologia</span></>}
            description="Da estratégia à execução: websites, cibersegurança, IA e infraestrutura IT para empresas modernas em Moçambique."
          />
        </div>
      </section>

      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`border-b-4 border-foreground ${i % 2 === 1 ? "bg-secondary" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className={`${s.color} brutal-border-thick brutal-shadow p-8 inline-block`}>
                <div className="flex items-center gap-3 mb-2">
                  <s.icon size={32} strokeWidth={2.25} />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest">
                  Serviço {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-6 text-4xl md:text-5xl">{s.title}</h2>
              <p className="mt-5 text-lg text-muted-foreground">{s.intro}</p>
              {s.page && (
                <div className="mt-4">
                  <BrutalLink to={s.page} variant="white" size="md">
                    {s.pageLabel} <ArrowRight size={16} />
                  </BrutalLink>
                </div>
              )}
              <div className="mt-8">
                <BrutalLink to="/contacto" variant="primary" size="lg">
                  Solicitar Proposta <ArrowRight size={18} />
                </BrutalLink>
              </div>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {s.items.map((it) => (
                <div key={it.t} className="bg-background brutal-border-thick brutal-shadow p-6">
                  <it.icon size={24} className="mb-3" />
                  <h3 className="text-lg mb-1">{it.t}</h3>
                  <p className="text-sm text-muted-foreground">{it.d}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-mono">
                    <Check size={14} /> Incluído
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 text-center">
          <h2 className="text-4xl md:text-5xl">Não sabe por onde começar?</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Marque um diagnóstico gratuito com um especialista VATEK.
          </p>
          <div className="mt-8">
            <BrutalLink to="/contacto" variant="cyan" size="lg">
              Falar com Especialista <ArrowRight size={20} />
            </BrutalLink>
          </div>
        </div>
      </section>
    </>
  );
}
