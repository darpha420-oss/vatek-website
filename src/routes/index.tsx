import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  MonitorSmartphone,
  ShieldCheck,
  BrainCircuit,
  ServerCog,
  CheckCircle2,
  Zap,
  Target,
  Headphones,
  Search,
  ClipboardList,
  Rocket,
  TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "VATEK — Tecnologia, Cibersegurança e Websites em Moçambique",
      },
      {
        name: "description",
        content:
          "VATEK é uma empresa de tecnologia em Moçambique especializada em criação de websites profissionais, cibersegurança, IA e soluções digitais.",
      },
      { property: "og:title", content: "VATEK — Soluções Tecnológicas em Moçambique" },
      {
        property: "og:description",
        content:
          "Websites profissionais, cibersegurança e infraestrutura digital para empresas em Moçambique.",
      },
      {
        name: "keywords",
        content:
          "tecnologia em Moçambique, criação de websites profissionais, cibersegurança em Moçambique, empresa de TI Maputo, soluções digitais Moçambique, desenvolvimento web Maputo, inteligência artificial empresas, SOC Moçambique, infraestrutura IT, transformação digital",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "googlebot", content: "index, follow" },
      { property: "og:locale", content: "pt_MZ" },
      { property: "og:url", content: "https://www.vatek.co.mz/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "VATEK — Tecnologia e Cibersegurança em Moçambique" },
      { name: "twitter:description", content: "Websites profissionais, cibersegurança e soluções digitais para empresas em Moçambique." },
      { name: "geo.region", content: "MZ" },
      { name: "geo.placename", content: "Maputo" },
    ],
    links: [
      { rel: "canonical", href: "https://www.vatek.co.mz/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Organization", "LocalBusiness"],
          name: "VATEK",
          url: "https://www.vatek.co.mz",
          description:
            "Empresa de tecnologia em Moçambique. Websites, cibersegurança e soluções digitais.",
          email: "geral@vatek.co.mz",
          telephone: "+258875740709",
          address: {
            "@type": "PostalAddress",
            addressCountry: "MZ",
            addressLocality: "Maputo",
          },
          areaServed: { "@type": "Country", name: "Moçambique" },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+258875740709",
              contactType: "customer service",
              email: "geral@vatek.co.mz",
              areaServed: "MZ",
              availableLanguage: ["Portuguese"],
            },
            {
              "@type": "ContactPoint",
              telephone: "+258873432629",
              contactType: "customer service",
              areaServed: "MZ",
              availableLanguage: ["Portuguese"],
            },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

const services = [
  {
    icon: MonitorSmartphone,
    title: "Criação de Websites",
    description:
      "Websites profissionais, empresariais e e-commerce otimizados para SEO e conversão.",
    color: "bg-[var(--cyan-neo)]",
  },
  {
    icon: ShieldCheck,
    title: "Cibersegurança",
    description:
      "Monitorização SOC, proteção contra ataques e análise de vulnerabilidades.",
    color: "bg-[var(--green-neo)]",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência Artificial",
    description:
      "Automação de processos, análise de dados e soluções inteligentes para o seu negócio.",
    color: "bg-background",
  },
  {
    icon: ServerCog,
    title: "IT & Infraestrutura",
    description: "Redes, suporte técnico, cloud e gestão de sistemas empresariais.",
    color: "bg-foreground text-background",
  },
];

const differentiators = [
  { icon: Zap, title: "Especialistas", text: "Equipa especializada em tecnologia e segurança digital." },
  { icon: TrendingUp, title: "Escalável", text: "Soluções modernas que crescem com o seu negócio." },
  { icon: Target, title: "Resultados", text: "Foco em métricas reais e impacto no negócio." },
  { icon: Headphones, title: "Suporte 24/7", text: "Acompanhamento contínuo e resposta rápida." },
];

const process = [
  { icon: Search, step: "01", title: "Diagnóstico", text: "Avaliamos a sua situação e identificamos oportunidades." },
  { icon: ClipboardList, step: "02", title: "Planeamento", text: "Desenhamos a estratégia técnica e de execução." },
  { icon: Rocket, step: "03", title: "Implementação", text: "Construímos e implantamos com qualidade." },
  { icon: TrendingUp, step: "04", title: "Otimização", text: "Medimos, melhoramos e escalamos resultados." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative border-b-4 border-foreground overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-foreground text-background px-3 py-1.5 font-mono text-xs tracking-widest uppercase mb-6 brutal-shadow-sm"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="w-2 h-2 bg-[var(--green-neo)] animate-pulse" />
              Tecnologia em Moçambique
            </motion.div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] break-words">
              Soluções{" "}
              <motion.span
                className="bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block"
                initial={{ rotate: -3, scale: 0.9, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 180 }}
              >
                Tecnológicas
              </motion.span>
              , Cibersegurança e Websites Profissionais em Moçambique
            </h1>
            <motion.p
              className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Ajudamos empresas a crescer com tecnologia, segurança digital e
              inovação. Construímos a infraestrutura digital do futuro do seu
              negócio.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <BrutalLink to="/contacto" variant="cyan" size="lg">
                Solicitar Proposta <ArrowRight size={20} />
              </BrutalLink>
              <BrutalLink to="/contacto" variant="white" size="lg">
                Falar com Especialista
              </BrutalLink>
            </motion.div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-mono">
              {["Websites Pro", "Cibersegurança", "Cloud & IA"].map((t, i) => (
                <motion.span
                  key={t}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                >
                  <CheckCircle2 size={16} /> {t}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative">
              <motion.div
                className="absolute -top-4 -left-4 w-full h-full bg-[var(--cyan-neo)] brutal-border-thick"
                animate={{ x: [-16, -12, -16], y: [-16, -20, -16] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative bg-foreground text-background brutal-border-thick p-8 space-y-4">
                <div className="flex items-center justify-between border-b-2 border-background/30 pb-3">
                  <span className="font-mono text-xs tracking-widest text-[var(--cyan-neo)]">VATEK://STATUS</span>
                  <div className="flex gap-1">
                    <motion.div className="w-3 h-3 bg-[var(--green-neo)]" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                    <motion.div className="w-3 h-3 bg-[var(--cyan-neo)]" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} />
                    <div className="w-3 h-3 bg-background" />
                  </div>
                </div>
                <div className="font-mono text-sm space-y-2">
                  {[
                    ["$ scan --website", "→ SEO score: 98/100"],
                    ["$ security --check", "→ Threats blocked: 1.247"],
                    ["$ deploy --production", "→ Online ✓"],
                  ].map(([cmd, out], i) => (
                    <motion.div
                      key={cmd}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.25 }}
                    >
                      <div><span className="text-[var(--green-neo)]">{cmd.slice(0,1)}</span>{cmd.slice(1)}</div>
                      <div className={i === 2 ? "text-[var(--cyan-neo)]" : "text-background/70"}>{out}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROBLEMA + SOLUÇÃO */}
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="O Desafio"
            title={<>A sua empresa está preparada para o <span className="bg-[var(--green-neo)] px-2 brutal-border-thick inline-block">mundo digital</span>?</>}
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Sem website = sem clientes", d: "Empresas invisíveis online perdem oportunidades todos os dias." },
              { n: "02", t: "Falta de segurança", d: "Dados expostos colocam o seu negócio e os seus clientes em risco." },
              { n: "03", t: "Processos manuais", d: "Tarefas repetitivas reduzem produtividade e atrasam o crescimento." },
            ].map((p) => (
              <div key={p.n} className="bg-background brutal-border-thick brutal-shadow p-6">
                <div className="font-mono text-3xl text-muted-foreground mb-3">{p.n}</div>
                <h3 className="text-xl mb-2">{p.t}</h3>
                <p className="text-muted-foreground text-sm">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-foreground text-background brutal-border-thick brutal-shadow-cyan p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-2xl md:text-3xl font-display max-w-2xl">
              A VATEK resolve isso com{" "}
              <span className="text-[var(--cyan-neo)]">soluções tecnológicas completas</span>.
            </p>
            <BrutalLink to="/servicos" variant="cyan" size="lg">
              Ver Serviços <ArrowRight size={20} />
            </BrutalLink>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Serviços"
            title={<>Tudo o que precisa para <span className="underline decoration-[var(--cyan-neo)] decoration-8 underline-offset-4">crescer</span></>}
            description="Soluções completas em tecnologia, segurança e desenvolvimento digital para empresas em Moçambique."
          />
          <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className={`${s.color} brutal-border-thick brutal-shadow p-8 brutal-hover`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 bg-background brutal-border-thick brutal-shadow-sm flex items-center justify-center">
                    <s.icon size={30} strokeWidth={2.25} className="text-foreground" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest bg-foreground text-background px-2 py-1">
                    Pro
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl mb-3">{s.title}</h3>
                <p className={`mb-6 ${s.color === "bg-foreground text-background" ? "text-background/80" : "text-foreground/80"}`}>
                  {s.description}
                </p>
                <Link
                  to="/servicos"
                  className="inline-flex items-center gap-2 font-display uppercase text-sm border-b-2 border-current pb-1 hover:gap-3 transition-all"
                >
                  Saiba mais <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="border-b-4 border-foreground bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Por quê VATEK"
            title={<span className="text-background">Por que escolher a <span className="text-[var(--cyan-neo)]">VATEK</span>?</span>}
            description={<span className="text-background/70">Somos o parceiro tecnológico que entrega resultados reais para o seu negócio.</span>}
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map((d) => (
              <div key={d.title} className="bg-background text-foreground brutal-border-thick p-6 brutal-shadow-cyan">
                <d.icon size={32} className="mb-4" />
                <h3 className="text-xl mb-2">{d.title}</h3>
                <p className="text-sm text-muted-foreground">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Processo"
            title="Como trabalhamos"
            description="Um processo simples, claro e focado em resultados desde o primeiro contacto."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p) => (
              <div key={p.step} className="bg-background brutal-border-thick brutal-shadow p-6 relative">
                <div className="absolute -top-4 -right-4 bg-[var(--green-neo)] brutal-border-thick px-3 py-1 font-mono font-bold">
                  {p.step}
                </div>
                <p.icon size={28} className="mb-4" />
                <h3 className="text-xl mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full bg-[var(--cyan-neo)] brutal-border-thick hidden md:block" />
            <div className="relative bg-foreground text-background brutal-border-thick p-10 md:p-16 text-center">
              <h2 className="text-4xl md:text-6xl text-background">
                Pronto para <span className="text-[var(--cyan-neo)]">transformar</span> o seu negócio?
              </h2>
              <p className="mt-6 text-lg text-background/70 max-w-2xl mx-auto">
                Fale com a nossa equipa e receba uma proposta personalizada em 24 horas.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <BrutalLink to="/contacto" variant="cyan" size="lg">
                  Solicitar Proposta <ArrowRight size={20} />
                </BrutalLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

