import { createFileRoute } from "@tanstack/react-router";
import { BrutalLink } from "@/components/BrutalButton";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowRight, Building2, Store, GraduationCap, Heart, Briefcase, Factory, Check } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      { title: "Soluções Digitais por Setor | VATEK Moçambique" },
      {
        name: "description",
        content:
          "Soluções tecnológicas VATEK para empresas, comércio, educação, saúde e indústria em Moçambique.",
      },
      { property: "og:title", content: "Soluções Digitais — VATEK" },
      {
        property: "og:description",
        content:
          "Soluções por setor: tecnologia, segurança e websites para o seu negócio.",
      },
    ],
  }),
  component: SolutionsPage,
});

const solutions = [
  {
    icon: Building2,
    t: "Empresas & Corporate",
    d: "Plataformas internas, intranets e segurança corporativa.",
    desc: "Empresas com equipas dispersas perdem tempo com informação espalhada por emails e folhas de cálculo. Centralizamos processos e protegemos os dados que sustentam o negócio.",
    items: [
      "Intranets e portais internos com acessos por função",
      "Automação de pedidos, aprovações e fluxos de trabalho",
      "Proteção de dados, backups e monitorização de segurança",
    ],
    to: "/it-infraestrutura-mocambique",
    link: "Ver IT & Infraestrutura",
  },
  {
    icon: Store,
    t: "Comércio & Retail",
    d: "Lojas online, sistemas de pagamento e CRM.",
    desc: "Vender online em Moçambique exige mais do que um catálogo: pagamentos que funcionam, stock controlado e clientes que voltam. Ligamos a loja aos canais onde os seus clientes já estão.",
    items: [
      "Lojas online com pagamentos integrados e gestão de stock",
      "Atendimento e encomendas por WhatsApp, site e redes sociais",
      "CRM e dashboards de vendas para decidir com dados",
    ],
    to: "/websites-mocambique",
    link: "Ver Criação de Websites",
  },
  {
    icon: GraduationCap,
    t: "Educação",
    d: "Plataformas de e-learning e gestão escolar.",
    desc: "Escolas e centros de formação precisam de gerir alunos, pagamentos e conteúdos sem papelada. Criamos plataformas simples para ensinar e administrar, presencial ou à distância.",
    items: [
      "Plataformas de e-learning com cursos, testes e certificados",
      "Gestão de inscrições, propinas e comunicação com encarregados",
      "Sites institucionais que captam novos alunos",
    ],
    to: "/websites-mocambique",
    link: "Ver Criação de Websites",
  },
  {
    icon: Heart,
    t: "Saúde",
    d: "Sistemas seguros para clínicas, hospitais e laboratórios.",
    desc: "Dados de pacientes são dos mais sensíveis que existem. Ajudamos clínicas e laboratórios a marcar, atender e registar com segurança — sem perder tempo em tarefas repetitivas.",
    items: [
      "Marcações online e por telefone com assistentes de IA",
      "Sistemas de registos clínicos com acessos controlados",
      "Proteção contra ransomware e backups testados",
    ],
    to: "/ciberseguranca-mocambique",
    link: "Ver Cibersegurança",
  },
  {
    icon: Briefcase,
    t: "Serviços Profissionais",
    d: "Sites institucionais e automação para serviços.",
    desc: "Advogados, contabilistas, consultores e agências vivem da confiança. Um site profissional e processos automatizados libertam tempo para o trabalho que os clientes pagam.",
    items: [
      "Sites institucionais que geram contactos e credibilidade",
      "Automação de propostas, faturas e acompanhamento de clientes",
      "Assistentes de IA para responder e agendar 24/7",
    ],
    to: "/inteligencia-artificial-mocambique",
    link: "Ver Inteligência Artificial",
  },
  {
    icon: Factory,
    t: "Indústria",
    d: "IoT, monitorização e dashboards operacionais.",
    desc: "Paragens não planeadas custam dinheiro. Ligamos máquinas, sensores e equipas a painéis em tempo real, para ver problemas antes de pararem a produção.",
    items: [
      "Sensores IoT e monitorização de equipamentos",
      "Dashboards operacionais em tempo real",
      "Alertas automáticos e histórico para manutenção preventiva",
    ],
    to: "/it-infraestrutura-mocambique",
    link: "Ver IT & Infraestrutura",
  },
];

function SolutionsPage() {
  return (
    <>
      <section className="border-b-4 border-foreground bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
          <SectionHeading
            eyebrow="Soluções por setor"
            title={<span className="text-background">Tecnologia desenhada para o <span className="text-[var(--cyan-neo)]">seu setor</span></span>}
            description={<span className="text-background/70">Cada indústria tem desafios próprios. Construímos soluções que se adaptam à realidade do seu negócio.</span>}
          />
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-8">
            Clique num setor para ver a solução completa
          </p>
          <Accordion type="single" collapsible defaultValue="Empresas & Corporate" className="grid md:grid-cols-2 gap-6 items-start">
            {solutions.map((s, i) => (
              <AccordionItem
                key={s.t}
                value={s.t}
                className={`brutal-border-thick brutal-shadow border-b-0 ${
                  i % 3 === 0 ? "bg-[var(--cyan-neo)]" : i % 3 === 1 ? "bg-background" : "bg-[var(--green-neo)]"
                }`}
              >
                <AccordionTrigger className="p-6 md:p-8 gap-4 hover:no-underline [&>svg]:h-6 [&>svg]:w-6 [&>svg]:text-foreground [&>svg]:duration-300">
                  <span className="flex items-center gap-4">
                    <span className="w-14 h-14 shrink-0 bg-foreground text-background flex items-center justify-center brutal-shadow-sm">
                      <s.icon size={26} />
                    </span>
                    <span>
                      <span className="block font-display text-2xl leading-tight uppercase">{s.t}</span>
                      <span className="block mt-1 text-sm font-mono uppercase tracking-wide text-foreground/70">{s.d}</span>
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 md:px-8 pb-6 md:pb-8">
                  <p className="text-sm text-foreground/80 mb-4">{s.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm">
                        <Check size={14} className="mt-0.5 shrink-0" /> {it}
                      </li>
                    ))}
                  </ul>
                  <BrutalLink to={s.to} variant="white" size="md">
                    {s.link} <ArrowRight size={16} />
                  </BrutalLink>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-secondary border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 text-center">
          <h2 className="text-4xl md:text-5xl">A sua solução não está aqui?</h2>
          <p className="mt-4 text-muted-foreground">Construímos sob medida.</p>
          <div className="mt-8">
            <BrutalLink to="/contacto" variant="primary" size="lg">
              Conversar com a VATEK <ArrowRight size={20} />
            </BrutalLink>
          </div>
        </div>
      </section>
    </>
  );
}
