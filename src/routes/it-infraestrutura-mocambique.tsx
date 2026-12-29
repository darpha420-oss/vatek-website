import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  Database,
  Cloud,
  HeadphonesIcon,
  Check,
  ServerCog,
  ShieldCheck,
  HardDriveDownload,
  Activity,
  ExternalLink,
} from "lucide-react";

const faqs = [
  {
    q: "A minha empresa precisa de servidores próprios ou cloud?",
    a: "Depende do caso: sistemas críticos, custos em moeda estrangeira e qualidade da ligação pesam na decisão. Em Moçambique já existem opções de cloud local e regional. A VATEK avalia o seu cenário e recomenda a arquitetura certa — local, cloud ou híbrida.",
  },
  {
    q: "O que acontece se um servidor falhar ou houver um ataque?",
    a: "Com backups testados e um plano de recuperação, os sistemas são restaurados rapidamente. O caso do Millennium bim abaixo mostra isso na prática: o banco desligou o data center principal e os clientes não deram conta.",
  },
  {
    q: "Fazem suporte contínuo ou só a instalação?",
    a: "Oferecemos gestão contínua: monitorização, atualizações, backups e suporte técnico. O objetivo é prevenir paragens, não apenas reagir a elas.",
  },
  {
    q: "Trabalham com empresas fora de Maputo?",
    a: "Sim, em todo o Moçambique. Grande parte do trabalho é feito remotamente, com deslocações quando o projeto exige presença física.",
  },
];

const realCases = [
  {
    icon: HardDriveDownload,
    org: "Millennium bim + Vodacom — Moçambique",
    sector: "Banca",
    before: "Sistema de recuperação de desastres dependente da infraestrutura própria do banco.",
    after: "Disaster recovery alojado no Centro de Dados da Vodacom (certificação Tier 3). Em dezembro, o banco desligou completamente o data center principal para obras elétricas e todos os sistemas continuaram a operar — sem os clientes se aperceberem.",
    source: "Diário Económico, 25 fev 2026",
    url: "https://www.diarioeconomico.co.mz/2026/02/25/trends/tech/millennium-bim-transfere-disaster-recovery-para-o-data-center-da-vodacom/",
  },
  {
    icon: Database,
    org: "Banco de Moçambique",
    sector: "Banca central",
    before: "Backups das máquinas virtuais feitos com scripts manuais, com risco de perda de dados e recuperação demorada.",
    after: "Sistema centralizado de backup e recuperação (Storware) para cerca de 50 hosts: menos incidentes, agendamento automático e recuperação mais rápida e fiável.",
    source: "Storware — caso Banco de Moçambique, ago 2026",
    url: "https://storware.eu/case-study/case-study-banco-mocambique/",
  },
  {
    icon: Cloud,
    org: "2IBI Software — Moçambique",
    sector: "Consultoria ERP",
    before: "Servidores locais com instalações demoradas, manutenção cara e acesso remoto limitado — problemas agravados com o trabalho remoto.",
    after: "ERP alojado na cloud: preparação de ambientes passou de horas para minutos, menos paragens, e mais de metade dos clientes adotou a solução cloud.",
    source: "V2 Cloud — caso 2IBI Software",
    url: "https://v2cloud.com/customers/2ibi-software",
  },
  {
    icon: Activity,
    org: "Mozimpor (projeto da OmniServe) — Moçambique",
    sector: "Importação / operações",
    before: "Paragens frequentes de TI a afetar as operações da empresa.",
    after: "Monitorização proativa 24/7 e TI gerida. Resultados reportados pelo prestador: 99,9% de disponibilidade e redução de 50% nos pedidos de suporte.",
    source: "OmniServe — histórias de sucesso",
    url: "https://www.omniservemz.com/",
  },
];

export const Route = createFileRoute("/it-infraestrutura-mocambique")({
  head: () => ({
    meta: [
      { title: "IT & Infraestrutura para Empresas em Moçambique | VATEK" },
      {
        name: "description",
        content:
          "IT e infraestrutura para empresas em Moçambique: redes, servidores, cloud, backups e suporte técnico contínuo. Casos reais de empresas moçambicanas com resultados.",
      },
      {
        name: "keywords",
        content:
          "infraestrutura IT Moçambique, suporte técnico empresas Moçambique, cloud Moçambique, backup empresarial Moçambique, redes e servidores Maputo, gestão de TI Moçambique",
      },
      { property: "og:title", content: "IT & Infraestrutura para Empresas em Moçambique | VATEK" },
      {
        property: "og:description",
        content:
          "Redes, servidores, cloud e suporte contínuo para empresas moçambicanas — com casos reais de continuidade operacional.",
      },
      { property: "og:url", content: "https://www.vatek.co.mz/it-infraestrutura-mocambique" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://www.vatek.co.mz/it-infraestrutura-mocambique" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "IT & Infraestrutura para Empresas em Moçambique",
          serviceType: "Infraestrutura IT e suporte técnico",
          provider: {
            "@type": "LocalBusiness",
            name: "VATEK",
            url: "https://www.vatek.co.mz",
            telephone: "+258875740709",
            email: "geral@vatek.co.mz",
            address: {
              "@type": "PostalAddress",
              addressCountry: "MZ",
              addressLocality: "Maputo",
            },
          },
          areaServed: { "@type": "Country", name: "Moçambique" },
          url: "https://www.vatek.co.mz/it-infraestrutura-mocambique",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: ITPage,
});

const services = [
  { icon: Database, t: "Redes e servidores", d: "Infraestrutura escalável e segura, desenhada para a realidade da sua operação em Moçambique." },
  { icon: Cloud, t: "Cloud e migrações", d: "Migração e gestão de ambientes cloud — internacionais ou locais — sem perda de dados nem paragens." },
  { icon: HardDriveDownload, t: "Backups e recuperação", d: "Cópias automáticas, testadas e com plano de recuperação para o negócio nunca parar." },
  { icon: Activity, t: "Monitorização proativa", d: "Vigilância contínua de sistemas para detetar problemas antes de causarem paragens." },
  { icon: ShieldCheck, t: "Segurança da infraestrutura", d: "Atualizações, acessos controlados e boas práticas integradas com a nossa equipa de cibersegurança." },
  { icon: HeadphonesIcon, t: "Suporte técnico contínuo", d: "Assistência para a sua equipa, remota em todo o país e presencial quando necessário." },
];

function ITPage() {
  return (
    <>
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="IT & Infraestrutura · Moçambique"
            title={<>IT e infraestrutura para empresas em <span className="bg-foreground text-background px-2 brutal-border-thick inline-block">Moçambique</span></>}
            description="Redes, servidores, cloud, backups e suporte contínuo para empresas em todo o país. Sistemas que não param, dados protegidos e uma equipa técnica sempre disponível."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <BrutalLink to="/contacto" variant="primary" size="lg">
              Pedir Avaliação Gratuita <ArrowRight size={18} />
            </BrutalLink>
            <BrutalLink to="/ciberseguranca-mocambique" variant="white" size="lg">
              Ver Cibersegurança
            </BrutalLink>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">Casos reais: infraestrutura que sustenta o negócio</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-4">
            Exemplos publicados de empresas moçambicanas que investiram em infraestrutura e continuidade. São projetos de outras empresas — não da VATEK — com as fontes originais ligadas.
          </p>
          <p className="text-sm font-mono text-muted-foreground mb-10">
            Os números são os reportados pelas fontes.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {realCases.map((c) => (
              <div key={c.org} className="bg-background brutal-border-thick brutal-shadow p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <c.icon size={24} />
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{c.sector}</span>
                </div>
                <h3 className="text-lg mb-3">{c.org}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-mono text-xs uppercase">Antes: </span>{c.before}
                </p>
                <p className="text-sm mb-4">
                  <span className="font-mono text-xs uppercase">Depois: </span>{c.after}
                </p>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-2 text-xs font-mono hover:text-[var(--cyan-neo)]"
                >
                  Fonte: {c.source} <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">O que a VATEK faz por si</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10">
            Da avaliação inicial à gestão contínua: infraestrutura pensada para a realidade moçambicana.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <div key={s.t} className="bg-background brutal-border-thick brutal-shadow p-6">
                <s.icon size={24} className="mb-3" />
                <h3 className="text-lg mb-1">{s.t}</h3>
                <p className="text-sm text-muted-foreground">{s.d}</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-mono">
                  <Check size={14} /> Serviço VATEK
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-4xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-10">Perguntas frequentes</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="bg-background brutal-border-thick brutal-shadow p-6">
                <h3 className="text-lg mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 text-center">
          <h2 className="text-4xl md:text-5xl">Os seus sistemas estão prontos para uma falha?</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Comece com uma avaliação gratuita da infraestrutura. Dizemos-lhe o que está em risco e o que corrigir primeiro.
          </p>
          <div className="mt-8">
            <BrutalLink to="/contacto" variant="green" size="lg">
              Falar com Especialista <ArrowRight size={20} />
            </BrutalLink>
          </div>
        </div>
      </section>
    </>
  );
}