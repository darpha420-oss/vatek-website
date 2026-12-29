import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  Bot,
  BarChart3,
  Sparkles,
  Check,
  MessageSquare,
  FileText,
  Workflow,
  ExternalLink,
} from "lucide-react";

const faqs = [
  {
    q: "A inteligência artificial serve para uma empresa pequena em Moçambique?",
    a: "Sim. Os casos reais abaixo mostram ganhos em empresas de várias dimensões: atendimento por WhatsApp, cotações automáticas e leitura de documentos são automações acessíveis que poupam horas de trabalho todos os dias.",
  },
  {
    q: "A IA substitui os meus trabalhadores?",
    a: "O objetivo é retirar tarefas repetitivas — responder às mesmas perguntas, copiar dados entre sistemas, preencher formulários — para que a equipa se concentre em vendas, clientes e decisões. Nos casos reais, as pessoas passaram a fazer trabalho de maior valor.",
  },
  {
    q: "Por onde começa um projeto de IA na minha empresa?",
    a: "Por um diagnóstico gratuito: mapeamos os processos que consomem mais tempo, escolhemos um ou dois com maior retorno e implementamos por etapas, medindo resultados antes de avançar.",
  },
  {
    q: "Os meus dados ficam seguros?",
    a: "Sim. Desenhamos as soluções com controlo de acessos, dados protegidos e cumprimento das regras aplicáveis. A segurança faz parte do projeto desde o início, não é um acrescento.",
  },
];

const realCases = [
  {
    icon: MessageSquare,
    org: "Prosys Services — Maputo, Moçambique",
    sector: "Autopeças e serviços técnicos",
    before: "Atendimento, pedidos de peças e cotações feitos manualmente, com picos de procura que a equipa não conseguia absorver.",
    after: "Chatbot e cotações automáticas integrados com WhatsApp, website e redes sociais, mais dashboard de stocks. Resultado reportado: aumento de 30% nas vendas.",
    source: "Manifold — caso Prosys Services",
    url: "https://manifold.co.mz/pt/cases/prosys-services/",
  },
  {
    icon: FileText,
    org: "Banco moçambicano (projeto da Marrar, Maputo)",
    sector: "Banca",
    before: "Abertura de conta com dados digitados duas vezes, formulários em papel e processos que ultrapassavam as 48 horas.",
    after: "Extração automática de documentos e integração com o sistema central: abertura de conta em 2 minutos e mais de 19.000 contas abertas fora das agências.",
    source: "Marrar — casos de estudo",
    url: "https://marrar.co.mz/case-studies.html",
  },
  {
    icon: Bot,
    org: "Clínica em Moçambique (projeto da Marrar)",
    sector: "Saúde",
    before: "Marcações apenas por telefone e ao balcão, das 8h às 17h. 10 a 15 chamadas perdidas por dia — consultas que nunca aconteciam.",
    after: "Agente de voz com IA que atende, verifica a disponibilidade real dos médicos e marca diretamente no sistema: zero chamadas perdidas e marcações 24/7.",
    source: "Marrar — casos de estudo",
    url: "https://marrar.co.mz/case-studies.html",
  },
  {
    icon: Workflow,
    org: "Índico Seguros — Maputo, Moçambique",
    sector: "Seguros",
    before: "Atendimento telefónico tradicional, limitado pela capacidade da equipa.",
    after: "Call center suportado por IA com capacidade para gerir até mil chamadas em simultâneo, anunciado em setembro de 2026 junto com nova aplicação digital para clientes.",
    source: "MZ News, 9 set 2026",
    url: "https://mznews.co.mz/presidente-da-republica-desafia-indico-seguros-a-reforcar-inovacao-e-ambicao-de-crescimento-internacional/",
  },
  {
    icon: BarChart3,
    org: "Standard Bank — África do Sul",
    sector: "Banca",
    before: "Menus telefónicos rígidos e muito trabalho administrativo depois de cada chamada.",
    after: "IA no call center que entende o pedido em linguagem natural: mais 13% de chamadas atendidas por dia por colaborador e menos tempo de espera (dados de dez 2026).",
    source: "Standard Bank, 2 dez 2026",
    url: "https://www.standardbank.co.za/southafrica/news-and-media/newsroom/standard-bank-moves-ai-to-frontline-banking",
  },
  {
    icon: FileText,
    org: "Invoza — Nairobi, Quénia",
    sector: "Fintech / contas a pagar",
    before: "85.000 faturas por mês lidas manualmente: 7,5 minutos por fatura e 31% a precisar de correção humana.",
    after: "Pipeline de IA que lê PDFs, scans e fotos de telemóvel: tempo por fatura caiu 75% (para 1,9 min) e 67% das faturas processadas sem intervenção humana.",
    source: "Figwave Global — caso Invoza",
    url: "https://figwaveglobal.com/case-studies/invoza-agentic-ai-accounts-payable",
  },
];

export const Route = createFileRoute("/inteligencia-artificial-mocambique")({
  head: () => ({
    meta: [
      { title: "Inteligência Artificial para Empresas em Moçambique | VATEK" },
      {
        name: "description",
        content:
          "Inteligência artificial e automação para empresas em Moçambique: chatbots, atendimento 24/7, leitura de documentos e dashboards. Veja casos reais com resultados medidos.",
      },
      {
        name: "keywords",
        content:
          "inteligência artificial Moçambique, IA para empresas Moçambique, automação de processos Moçambique, chatbot WhatsApp Moçambique, automação empresarial Maputo, IA atendimento ao cliente",
      },
      { property: "og:title", content: "Inteligência Artificial para Empresas em Moçambique | VATEK" },
      {
        property: "og:description",
        content:
          "Automação e IA para empresas moçambicanas, com casos reais de processos que passaram de horas a minutos.",
      },
      { property: "og:url", content: "https://www.vatek.co.mz/inteligencia-artificial-mocambique" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://www.vatek.co.mz/inteligencia-artificial-mocambique" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Inteligência Artificial para Empresas em Moçambique",
          serviceType: "Inteligência artificial e automação de processos",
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
          url: "https://www.vatek.co.mz/inteligencia-artificial-mocambique",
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
  component: IAPage,
});

const services = [
  { icon: Bot, t: "Chatbots e atendimento 24/7", d: "Assistentes no WhatsApp, site e redes sociais que respondem, fazem cotações e marcam serviços a qualquer hora." },
  { icon: Workflow, t: "Automação de processos", d: "Robôs e fluxos que eliminam tarefas repetitivas: digitação de dados, formulários, encaminhamento de pedidos." },
  { icon: FileText, t: "Leitura inteligente de documentos", d: "Extração automática de dados de faturas, contratos e documentos digitalizados ou fotografados." },
  { icon: BarChart3, t: "Dashboards e análise de dados", d: "Painéis com os números do negócio em tempo real para decisões mais rápidas e informadas." },
  { icon: Sparkles, t: "Soluções à medida", d: "Recomendação, previsão de procura e outras aplicações de IA desenhadas para o seu processo concreto." },
];

function IAPage() {
  return (
    <>
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Inteligência Artificial · Moçambique"
            title={<>Inteligência artificial para empresas em <span className="bg-background px-2 brutal-border-thick inline-block">Moçambique</span></>}
            description="A VATEK aplica IA e automação a processos reais de trabalho: atendimento, cotações, documentos e dados. Menos tarefas repetitivas, mais tempo para vender e servir clientes — em todo o país."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <BrutalLink to="/contacto" variant="primary" size="lg">
              Pedir Diagnóstico Gratuito <ArrowRight size={18} />
            </BrutalLink>
            <BrutalLink to="/servicos" variant="white" size="lg">
              Ver Todos os Serviços
            </BrutalLink>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">Casos reais: processos que mudaram</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-4">
            Exemplos publicados em Moçambique e em África, com resultados medidos. São projetos de outras empresas — não da VATEK — e mostram o que esta tecnologia já faz hoje, incluindo no nosso mercado.
          </p>
          <p className="text-sm font-mono text-muted-foreground mb-10">
            Cada caso tem a fonte original ligada. Os números são os reportados pelas fontes.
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
            Aplicamos o mesmo tipo de solução ao seu processo concreto, por etapas e com resultados medidos.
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
          <h2 className="text-4xl md:text-5xl">Que processo da sua empresa consome mais tempo?</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Comece com um diagnóstico gratuito. Identificamos onde a automação dá mais retorno e propomos um plano por etapas.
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