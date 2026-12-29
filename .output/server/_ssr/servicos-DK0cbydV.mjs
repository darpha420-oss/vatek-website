import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { B as BrutalLink } from "./router-BdED3Q_g.mjs";
import { S as SectionHeading } from "./SectionHeading-DNzAxPb8.mjs";



import "./index.mjs";

import { _ as Globe, $ as ShoppingCart, Q as Sparkles, c as MonitorSmartphone, w as Radar, x as Lock, y as TriangleAlert, S as ShieldCheck, J as Bot, N as ChartColumn, B as BrainCircuit, V as Database, Y as Cloud, H as Headphones, d as ServerCog, A as ArrowRight, s as Check } from "../_libs/lucide-react.mjs";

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




const services = [{
  id: "websites",
  icon: MonitorSmartphone,
  color: "bg-[var(--cyan-neo)]",
  title: "Criação de Websites",
  page: "/websites-mocambique",
  pageLabel: "Criação de Websites em Moçambique",
  intro: "Websites profissionais, rápidos e otimizados para conversão e SEO em Moçambique.",
  items: [{
    icon: Globe,
    t: "Websites empresariais",
    d: "Sites institucionais modernos com foco em credibilidade."
  }, {
    icon: ShoppingCart,
    t: "E-commerce",
    d: "Lojas online completas com pagamentos integrados."
  }, {
    icon: Sparkles,
    t: "Landing pages",
    d: "Páginas de campanha de alta conversão."
  }]
}, {
  id: "ciberseguranca",
  icon: ShieldCheck,
  color: "bg-[var(--green-neo)]",
  title: "Cibersegurança",
  page: "/ciberseguranca-mocambique",
  pageLabel: "Cibersegurança em Moçambique",
  intro: "Protegemos a sua empresa contra ameaças digitais com monitorização e análise contínuas.",
  items: [{
    icon: Radar,
    t: "Monitorização SOC",
    d: "Acompanhamento 24/7 de eventos e ameaças."
  }, {
    icon: Lock,
    t: "Proteção contra ataques",
    d: "Firewall, anti-DDoS e resposta a incidentes."
  }, {
    icon: TriangleAlert,
    t: "Análise de vulnerabilidades",
    d: "Pentests e auditorias técnicas regulares."
  }]
}, {
  id: "ia",
  icon: BrainCircuit,
  color: "bg-background",
  title: "Inteligência Artificial",
  page: "/inteligencia-artificial-mocambique",
  pageLabel: "Inteligência Artificial em Moçambique",
  intro: "Automação e dados ao serviço do seu negócio: menos esforço, mais resultados.",
  items: [{
    icon: Bot,
    t: "Automação de processos",
    d: "Robôs e fluxos para tarefas repetitivas."
  }, {
    icon: ChartColumn,
    t: "Análise de dados",
    d: "Dashboards inteligentes para decisões rápidas."
  }, {
    icon: Sparkles,
    t: "Soluções inteligentes",
    d: "Chatbots, recomendação e visão computacional."
  }]
}, {
  id: "it",
  icon: ServerCog,
  color: "bg-foreground text-background",
  title: "IT & Infraestrutura",
  page: "/it-infraestrutura-mocambique",
  pageLabel: "IT & Infraestrutura em Moçambique",
  intro: "Redes, servidores, cloud e suporte para manter a sua operação sempre online.",
  items: [{
    icon: Database,
    t: "Redes e servidores",
    d: "Infraestrutura escalável e segura."
  }, {
    icon: Cloud,
    t: "Cloud",
    d: "Migração e gestão de ambientes cloud modernos."
  }, {
    icon: Headphones,
    t: "Suporte técnico",
    d: "Assistência contínua para a sua equipa."
  }]
}];
function ServicesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Serviços", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Soluções completas em ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block", children: "tecnologia" })
    ] }), description: "Da estratégia à execução: websites, cibersegurança, IA e infraestrutura IT para empresas modernas em Moçambique." }) }) }),
    services.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: s.id, className: `border-b-4 border-foreground ${i % 2 === 1 ? "bg-secondary" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${s.color} brutal-border-thick brutal-shadow p-8 inline-block`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 32, strokeWidth: 2.25 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs uppercase tracking-widest", children: [
            "Serviço ",
            String(i + 1).padStart(2, "0")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 text-4xl md:text-5xl", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-muted-foreground", children: s.intro }),
        s.page && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: s.page, variant: "white", size: "md", children: [
          s.pageLabel,
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: "/contacto", variant: "primary", size: "lg", children: [
          "Solicitar Proposta ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-7 grid sm:grid-cols-2 gap-5", children: s.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background brutal-border-thick brutal-shadow p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(it.icon, { size: 24, className: "mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg mb-1", children: it.t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: it.d }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-2 text-xs font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }),
          " Incluído"
        ] })
      ] }, it.t)) })
    ] }) }, s.id)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl", children: "Não sabe por onde começar?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground max-w-2xl mx-auto", children: "Marque um diagnóstico gratuito com um especialista VATEK." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: "/contacto", variant: "cyan", size: "lg", children: [
        "Falar com Especialista ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 20 })
      ] }) })
    ] }) })
  ] });
}
export {
  ServicesPage as component
};
