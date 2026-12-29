import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { B as BrutalLink, H as cn } from "./router-BdED3Q_g.mjs";
import { S as SectionHeading } from "./SectionHeading-DNzAxPb8.mjs";
import { R as Root2, I as Item, H as Header, T as Trigger2, C as Content2 } from "../_libs/radix-ui__react-accordion.mjs";



import "./index.mjs";

import { a1 as Building2, a2 as Store, G as GraduationCap, a0 as Heart, a3 as Briefcase, a4 as Factory, s as Check, A as ArrowRight, a5 as ChevronDown } from "../_libs/lucide-react.mjs";

import "../_libs/unenv.mjs";


import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./contact-Df5qkRC0.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-collapsible.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/radix-ui__react-direction.mjs";
const Accordion = Root2;
const AccordionItem = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { ref, className: cn("border-b", className), ...props }));
AccordionItem.displayName = "AccordionItem";
const AccordionTrigger = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { className: "flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Trigger2,
  {
    ref,
    className: cn(
      "flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })
    ]
  }
) }));
AccordionTrigger.displayName = Trigger2.displayName;
const AccordionContent = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content2,
  {
    ref,
    className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pb-4 pt-0", className), children })
  }
));
AccordionContent.displayName = Content2.displayName;
const solutions = [{
  icon: Building2,
  t: "Empresas & Corporate",
  d: "Plataformas internas, intranets e segurança corporativa.",
  desc: "Empresas com equipas dispersas perdem tempo com informação espalhada por emails e folhas de cálculo. Centralizamos processos e protegemos os dados que sustentam o negócio.",
  items: ["Intranets e portais internos com acessos por função", "Automação de pedidos, aprovações e fluxos de trabalho", "Proteção de dados, backups e monitorização de segurança"],
  to: "/it-infraestrutura-mocambique",
  link: "Ver IT & Infraestrutura"
}, {
  icon: Store,
  t: "Comércio & Retail",
  d: "Lojas online, sistemas de pagamento e CRM.",
  desc: "Vender online em Moçambique exige mais do que um catálogo: pagamentos que funcionam, stock controlado e clientes que voltam. Ligamos a loja aos canais onde os seus clientes já estão.",
  items: ["Lojas online com pagamentos integrados e gestão de stock", "Atendimento e encomendas por WhatsApp, site e redes sociais", "CRM e dashboards de vendas para decidir com dados"],
  to: "/websites-mocambique",
  link: "Ver Criação de Websites"
}, {
  icon: GraduationCap,
  t: "Educação",
  d: "Plataformas de e-learning e gestão escolar.",
  desc: "Escolas e centros de formação precisam de gerir alunos, pagamentos e conteúdos sem papelada. Criamos plataformas simples para ensinar e administrar, presencial ou à distância.",
  items: ["Plataformas de e-learning com cursos, testes e certificados", "Gestão de inscrições, propinas e comunicação com encarregados", "Sites institucionais que captam novos alunos"],
  to: "/websites-mocambique",
  link: "Ver Criação de Websites"
}, {
  icon: Heart,
  t: "Saúde",
  d: "Sistemas seguros para clínicas, hospitais e laboratórios.",
  desc: "Dados de pacientes são dos mais sensíveis que existem. Ajudamos clínicas e laboratórios a marcar, atender e registar com segurança — sem perder tempo em tarefas repetitivas.",
  items: ["Marcações online e por telefone com assistentes de IA", "Sistemas de registos clínicos com acessos controlados", "Proteção contra ransomware e backups testados"],
  to: "/ciberseguranca-mocambique",
  link: "Ver Cibersegurança"
}, {
  icon: Briefcase,
  t: "Serviços Profissionais",
  d: "Sites institucionais e automação para serviços.",
  desc: "Advogados, contabilistas, consultores e agências vivem da confiança. Um site profissional e processos automatizados libertam tempo para o trabalho que os clientes pagam.",
  items: ["Sites institucionais que geram contactos e credibilidade", "Automação de propostas, faturas e acompanhamento de clientes", "Assistentes de IA para responder e agendar 24/7"],
  to: "/inteligencia-artificial-mocambique",
  link: "Ver Inteligência Artificial"
}, {
  icon: Factory,
  t: "Indústria",
  d: "IoT, monitorização e dashboards operacionais.",
  desc: "Paragens não planeadas custam dinheiro. Ligamos máquinas, sensores e equipas a painéis em tempo real, para ver problemas antes de pararem a produção.",
  items: ["Sensores IoT e monitorização de equipamentos", "Dashboards operacionais em tempo real", "Alertas automáticos e histórico para manutenção preventiva"],
  to: "/it-infraestrutura-mocambique",
  link: "Ver IT & Infraestrutura"
}];
function SolutionsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground bg-foreground text-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Soluções por setor", title: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-background", children: [
      "Tecnologia desenhada para o ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[var(--cyan-neo)]", children: "seu setor" })
    ] }), description: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-background/70", children: "Cada indústria tem desafios próprios. Construímos soluções que se adaptam à realidade do seu negócio." }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-widest text-muted-foreground mb-8", children: "Clique num setor para ver a solução completa" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "single", collapsible: true, defaultValue: "Empresas & Corporate", className: "grid md:grid-cols-2 gap-6 items-start", children: solutions.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionItem, { value: s.t, className: `brutal-border-thick brutal-shadow border-b-0 ${i % 3 === 0 ? "bg-[var(--cyan-neo)]" : i % 3 === 1 ? "bg-background" : "bg-[var(--green-neo)]"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "p-6 md:p-8 gap-4 hover:no-underline [&>svg]:h-6 [&>svg]:w-6 [&>svg]:text-foreground [&>svg]:duration-300", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-14 h-14 shrink-0 bg-foreground text-background flex items-center justify-center brutal-shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 26 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-2xl leading-tight uppercase", children: s.t }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block mt-1 text-sm font-mono uppercase tracking-wide text-foreground/70", children: s.d })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionContent, { className: "px-6 md:px-8 pb-6 md:pb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 mb-4", children: s.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 mb-6", children: s.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14, className: "mt-0.5 shrink-0" }),
            " ",
            it
          ] }, it)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: s.to, variant: "white", size: "md", children: [
            s.link,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
          ] })
        ] })
      ] }, s.t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl", children: "A sua solução não está aqui?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "Construímos sob medida." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: "/contacto", variant: "primary", size: "lg", children: [
        "Conversar com a VATEK ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 20 })
      ] }) })
    ] }) })
  ] });
}
export {
  SolutionsPage as component
};
