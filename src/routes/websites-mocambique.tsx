import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  Globe,
  ShoppingCart,
  Sparkles,
  Search,
  ClipboardList,
  Rocket,
  TrendingUp,
  Check,
  Smartphone,
  Gauge,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

const faqs = [
  {
    q: "Quanto custa um website profissional em Moçambique?",
    a: "O preço depende do tipo de projeto: um site institucional, uma loja online ou uma landing page têm âmbitos diferentes. A VATEK prepara uma proposta personalizada após um diagnóstico gratuito, sem compromisso.",
  },
  {
    q: "Quanto tempo demora a criar um website?",
    a: "Depende da dimensão e dos conteúdos. Após o diagnóstico, a VATEK apresenta um plano com prazos concretos para desenho, desenvolvimento, revisão e lançamento.",
  },
  {
    q: "O website fica otimizado para o Google?",
    a: "Sim. Todos os websites VATEK incluem SEO técnico: meta tags, sitemap, dados estruturados, velocidade de carregamento e adaptação a telemóveis.",
  },
  {
    q: "A VATEK faz manutenção depois do lançamento?",
    a: "Sim. Oferecemos suporte técnico contínuo, atualizações e monitorização para manter o site rápido, seguro e sempre online.",
  },
];

export const Route = createFileRoute("/websites-mocambique")({
  head: () => ({
    meta: [
      { title: "Criação de Websites em Moçambique — Sites Profissionais | VATEK" },
      {
        name: "description",
        content:
          "Criação de websites profissionais em Moçambique: sites empresariais, lojas online e landing pages otimizadas para SEO e conversão. Para empresas de Maputo à Beira, Nampula e todo o país. Diagnóstico gratuito.",
      },
      {
        name: "keywords",
        content:
          "criação de websites Moçambique, criação de sites Moçambique, desenvolvimento web Moçambique, websites profissionais Moçambique, loja online Moçambique, empresa de websites Moçambique, criação de websites Maputo, desenvolvimento web Beira, websites Nampula",
      },
      { property: "og:title", content: "Criação de Websites em Moçambique | VATEK" },
      {
        property: "og:description",
        content:
          "Sites empresariais, e-commerce e landing pages profissionais para empresas em todo o Moçambique. Rápidos, seguros e otimizados para o Google.",
      },
      { property: "og:url", content: "https://www.vatek.co.mz/websites-mocambique" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://www.vatek.co.mz/websites-mocambique" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Criação de Websites em Moçambique",
          serviceType: "Criação de websites profissionais",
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
          url: "https://www.vatek.co.mz/websites-mocambique",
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
  component: WebsitesMocambiquePage,
});

const included = [
  { icon: Globe, t: "Websites empresariais", d: "Sites institucionais modernos que transmitem credibilidade e geram contactos comerciais." },
  { icon: ShoppingCart, t: "Lojas online (e-commerce)", d: "Catálogo, carrinho e pagamentos integrados para vender em Moçambique e fora." },
  { icon: Sparkles, t: "Landing pages", d: "Páginas de campanha focadas numa única ação: pedir proposta, ligar ou comprar." },
  { icon: Smartphone, t: "Mobile-first", d: "Desenho pensado primeiro para telemóvel, onde está a maioria dos visitantes moçambicanos." },
  { icon: Gauge, t: "Velocidade e SEO técnico", d: "Carregamento rápido, meta tags, sitemap e dados estruturados para o Google." },
  { icon: ShieldCheck, t: "Segurança e HTTPS", d: "Certificado SSL, boas práticas de segurança e monitorização contínua." },
];

const process = [
  { icon: Search, step: "01", title: "Diagnóstico gratuito", text: "Percebemos o seu negócio, objetivos e concorrência, esteja onde estiver em Moçambique." },
  { icon: ClipboardList, step: "02", title: "Proposta e desenho", text: "Apresentamos estrutura, visual e prazo. Só avançamos com a sua aprovação." },
  { icon: Rocket, step: "03", title: "Desenvolvimento", text: "Construímos o site com revisão sua em cada etapa, até à versão final." },
  { icon: TrendingUp, step: "04", title: "Lançamento e crescimento", text: "Publicamos, medimos resultados e otimizamos para atrair mais clientes." },
];

function WebsitesMocambiquePage() {
  return (
    <>
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Websites · Moçambique"
            title={<>Criação de websites profissionais em <span className="bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block">Moçambique</span></>}
            description="A VATEK cria sites empresariais, lojas online e landing pages para empresas em todo o Moçambique — de Maputo à Beira, Nampula e restantes províncias. Rápidos, seguros e otimizados para aparecer no Google."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <BrutalLink to="/contacto" variant="primary" size="lg">
              Pedir Proposta Gratuita <ArrowRight size={18} />
            </BrutalLink>
            <BrutalLink to="/servicos" variant="white" size="lg">
              Ver Todos os Serviços
            </BrutalLink>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">O que incluímos</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10">
            Cada website é feito à medida do seu negócio, com tudo o que uma empresa moçambicana precisa para vender online.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {included.map((it) => (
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

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-4">Um caso real em Moçambique</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-10">
            Projeto publicado de outra empresa — não da VATEK — que mostra o impacto de um site bem integrado com o negócio.
          </p>
          <div className="bg-background brutal-border-thick brutal-shadow p-6 md:p-8 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Autopeças e serviços técnicos · Maputo
            </span>
            <h3 className="text-2xl mt-2 mb-4">Prosys Services</h3>
            <p className="text-sm text-muted-foreground mb-2">
              <span className="font-mono text-xs uppercase">Antes: </span>
              atendimento, pedidos de peças e cotações feitos manualmente, sem conseguir absorver os picos de procura das campanhas digitais.
            </p>
            <p className="text-sm mb-4">
              <span className="font-mono text-xs uppercase">Depois: </span>
              plataforma de e-commerce com chatbot, cotações automáticas e integração WhatsApp/website/redes sociais, mais dashboard de stocks. Resultado reportado: aumento de 30% nas vendas.
            </p>
            <a
              href="https://manifold.co.mz/pt/cases/prosys-services/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono hover:text-[var(--cyan-neo)]"
            >
              Fonte: Manifold — caso Prosys Services <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <h2 className="text-4xl md:text-5xl mb-10">Como trabalhamos</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p) => (
              <div key={p.step} className="bg-background brutal-border-thick brutal-shadow p-6">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Passo {p.step}
                </span>
                <p.icon size={24} className="my-3" />
                <h3 className="text-lg mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.text}</p>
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
          <h2 className="text-4xl md:text-5xl">Pronto para ter um website que traz clientes?</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Fale com a VATEK, onde quer que esteja em Moçambique: diagnóstico gratuito e proposta sem compromisso.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <BrutalLink to="/contacto" variant="cyan" size="lg">
              Falar com Especialista <ArrowRight size={20} />
            </BrutalLink>
            <BrutalLink to="/blog" variant="white" size="lg">
              Ler o Blog
            </BrutalLink>
          </div>
        </div>
      </section>
    </>
  );
}