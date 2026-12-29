import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { B as BrutalLink, E as faqs$3 } from "./router-BdED3Q_g.mjs";
import { S as SectionHeading } from "./SectionHeading-DNzAxPb8.mjs";



import "./index.mjs";

import { A as ArrowRight, v as FileSearch, d as ServerCog, S as ShieldCheck, w as Radar, x as Lock, y as TriangleAlert, z as Siren, E as Eye, G as GraduationCap, s as Check } from "../_libs/lucide-react.mjs";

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
  icon: Radar,
  t: "Monitorização SOC 24/7",
  d: "Acompanhamento contínuo de eventos e ameaças nos sistemas da sua empresa."
}, {
  icon: Lock,
  t: "Proteção contra ataques",
  d: "Firewall, anti-DDoS e proteção de email contra phishing e ransomware."
}, {
  icon: TriangleAlert,
  t: "Análise de vulnerabilidades",
  d: "Pentests e auditorias técnicas regulares, com relatório e plano de correção."
}, {
  icon: Siren,
  t: "Resposta a incidentes",
  d: "Isolamento, investigação e recuperação rápida quando algo corre mal."
}, {
  icon: Eye,
  t: "Monitorização de exposição",
  d: "Vigilância de credenciais e dados da empresa expostos na internet."
}, {
  icon: GraduationCap,
  t: "Formação de equipas",
  d: "Sensibilização dos colaboradores contra phishing e fraudes digitais."
}];
const risks = [{
  icon: FileSearch,
  t: "Phishing e fraude por email",
  d: "O ataque mais comum contra empresas moçambicanas: emails falsos que roubam passwords e desviam pagamentos."
}, {
  icon: ServerCog,
  t: "Ransomware",
  d: "Cifra os ficheiros da empresa e exige resgate. Sem backups e proteção, a operação pode parar dias."
}, {
  icon: ShieldCheck,
  t: "Servidores e websites expostos",
  d: "Falhas críticas em servidores Windows e equipamentos de rede são exploradas em massa — a correção tem de ser rápida."
}];
function CibersegurancaPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Cibersegurança · Moçambique", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Cibersegurança para empresas em ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--green-neo)] px-2 brutal-border-thick inline-block", children: "Moçambique" })
      ] }), description: "A VATEK protege empresas em Maputo e em todo o Moçambique contra ataques digitais: monitorização 24/7, proteção contra ransomware e phishing, auditorias e resposta a incidentes." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: "/contacto", variant: "primary", size: "lg", children: [
          "Pedir Diagnóstico de Segurança ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalLink, { to: "/blog", variant: "white", size: "lg", children: "Ver Alertas no Blog" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl mb-4", children: "Os riscos mais comuns" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground max-w-3xl mb-10", children: "As ameaças que mais atingem empresas em Moçambique — e que a VATEK acompanha diariamente no blog e nos alertas de segurança." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: risks.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background brutal-border-thick brutal-shadow p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(r.icon, { size: 24, className: "mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg mb-1", children: r.t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: r.d })
      ] }, r.t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl mb-4", children: "Como protegemos a sua empresa" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground max-w-3xl mb-10", children: "Segurança contínua, não apenas um antivírus: prevenção, deteção e resposta." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background brutal-border-thick brutal-shadow p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 24, className: "mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg mb-1", children: s.t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: s.d }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-2 text-xs font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }),
          " Serviço VATEK"
        ] })
      ] }, s.t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl px-4 md:px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl mb-10", children: "Perguntas frequentes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: faqs$3.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background brutal-border-thick brutal-shadow p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg mb-2", children: f.q }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: f.a })
      ] }, f.q)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl", children: "Sabe se a sua empresa está protegida?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground max-w-2xl mx-auto", children: "Comece com um diagnóstico de segurança gratuito. Sem compromisso, com relatório claro." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: "/contacto", variant: "green", size: "lg", children: [
        "Falar com Especialista ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 20 })
      ] }) })
    ] }) })
  ] });
}
export {
  CibersegurancaPage as component
};
