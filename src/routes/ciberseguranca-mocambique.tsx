import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  Radar,
  Lock,
  AlertTriangle,
  Check,
  ShieldCheck,
  Eye,
  Siren,
  GraduationCap,
  FileSearch,
  ServerCog,
} from "lucide-react";

const faqs = [
  {
    q: "A minha empresa em Moçambique precisa mesmo de cibersegurança?",
    a: "Se a sua empresa usa email, websites, faturação online ou dados de clientes, sim. Os ataques mais comuns — phishing, ransomware e fraudes por email — atingem empresas de qualquer dimensão, e Moçambique regista um aumento de fraudes digitais.",
  },
  {
    q: "O que é um SOC e a VATEK oferece esse serviço?",
    a: "SOC (Security Operations Center) é uma central de monitorização de segurança. A VATEK acompanha eventos e ameaças nos sistemas da sua empresa 24/7, para detetar e responder a incidentes antes de causarem danos.",
  },
  {
    q: "O que acontece se a minha empresa já foi atacada?",
    a: "A resposta a incidentes é prioritária: isolamos os sistemas afetados, investigamos a origem, removemos a ameaça e recuperamos a operação. Depois, aplicamos medidas para evitar repetição.",
  },
  {
    q: "Fazem auditorias e testes de intrusão (pentests)?",
    a: "Sim. Realizamos análises de vulnerabilidades e pentests regulares, com relatório claro das falhas encontradas e um plano de correção por ordem de risco.",
  },
];

export const Route = createFileRoute("/ciberseguranca-mocambique")({
  head: () => ({
    meta: [
      { title: "Cibersegurança para Empresas em Moçambique | VATEK" },
      {
        name: "description",
        content:
          "Cibersegurança em Moçambique: monitorização SOC 24/7, proteção contra ataques, análise de vulnerabilidades e resposta a incidentes para empresas em Maputo e todo o país.",
      },
      {
        name: "keywords",
        content:
          "cibersegurança Moçambique, cibersegurança Maputo, SOC Moçambique, proteção contra ransomware, auditoria de segurança informática, pentest Moçambique, segurança empresarial Moçambique",
      },
      { property: "og:title", content: "Cibersegurança para Empresas em Moçambique | VATEK" },
      {
        property: "og:description",
        content:
          "Monitorização 24/7, proteção contra ataques e resposta a incidentes para empresas moçambicanas.",
      },
      { property: "og:url", content: "https://www.vatek.co.mz/ciberseguranca-mocambique" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://www.vatek.co.mz/ciberseguranca-mocambique" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Cibersegurança para Empresas em Moçambique",
          serviceType: "Cibersegurança empresarial",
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
          url: "https://www.vatek.co.mz/ciberseguranca-mocambique",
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
  component: CibersegurancaPage,
});

const services = [
  { icon: Radar, t: "Monitorização SOC 24/7", d: "Acompanhamento contínuo de eventos e ameaças nos sistemas da sua empresa." },
  { icon: Lock, t: "Proteção contra ataques", d: "Firewall, anti-DDoS e proteção de email contra phishing e ransomware." },
  { icon: AlertTriangle, t: "Análise de vulnerabilidades", d: "Pentests e auditorias técnicas regulares, com relatório e plano de correção." },
  { icon: Siren, t: "Resposta a incidentes", d: "Isolamento, investigação e recuperação rápida quando algo corre mal." },
  { icon: Eye, t: "Monitorização de exposição", d: "Vigilância de credenciais e dados da empresa expostos na internet." },
  { icon: GraduationCap, t: "Formação de equipas", d: "Sensibilização dos colaboradores contra phishing e fraudes digitais." },
];

const risks = [
  { icon: FileSearch, t: "Phishing e fraude por email", d: "O ataque mais comum contra empresas moçambicanas: emails falsos que roubam passwords e desviam pagamentos." },
  { icon: ServerCog, t: "Ransomware", d: "Cifra os ficheiros da empresa e exige resgate. Sem backups e proteção, a operação pode parar dias." },
  { icon: ShieldCheck, t: "Servidores e websites expostos", d: "Falhas críticas em servidores Windows e equipamentos de rede são exploradas em massa — a correção tem de ser rápida." },
];

function CibersegurancaPage() {
  return (
    <>
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Cibersegurança · Moçambique"
            title={<>Cibersegurança para empresas em <span className="bg-[var(--green-neo)] px-2 brutal-border-thick inline-block">Moçambique</span></>}
            description="A VATEK protege empresas em Maputo e em todo o Moçambique contra ataques digitais: monitorização 24/7, proteção contra ransomware e phishing, auditorias e resposta a incidentes."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <BrutalLink to="/contacto" variant="primary" size="lg">
              Pedir Diagnóstico de Segurança <ArrowRight size={18} />
            </BrutalLink>
            <BrutalLink to="/blog" variant="white" size="lg">
              Ver Alertas no Blog
            </BrutalLink>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">Os riscos mais comuns</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10">
            As ameaças que mais atingem empresas em Moçambique — e que a VATEK acompanha diariamente no blog e nos alertas de segurança.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {risks.map((r) => (
              <div key={r.t} className="bg-background brutal-border-thick brutal-shadow p-6">
                <r.icon size={24} className="mb-3" />
                <h3 className="text-lg mb-1">{r.t}</h3>
                <p className="text-sm text-muted-foreground">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">Como protegemos a sua empresa</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10">
            Segurança contínua, não apenas um antivírus: prevenção, deteção e resposta.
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
          <h2 className="text-4xl md:text-5xl">Sabe se a sua empresa está protegida?</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Comece com um diagnóstico de segurança gratuito. Sem compromisso, com relatório claro.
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