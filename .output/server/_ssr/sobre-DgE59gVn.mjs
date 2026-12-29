import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { B as BrutalLink } from "./router-BdED3Q_g.mjs";
import { S as SectionHeading } from "./SectionHeading-DNzAxPb8.mjs";



import "./index.mjs";

import { A as ArrowRight, e as Target, E as Eye, a0 as Heart } from "../_libs/lucide-react.mjs";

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




function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Sobre nós", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Construímos o ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block", children: "futuro digital" }),
        " de Moçambique"
      ] }), description: "A VATEK é uma empresa de tecnologia que combina engenharia, design e segurança para entregar soluções modernas a empresas que querem crescer." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalLink, { to: "/contacto", variant: "primary", size: "lg", children: [
        "Trabalhar connosco ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 grid md:grid-cols-3 gap-6", children: [{
      icon: Target,
      t: "Missão",
      d: "Acelerar o crescimento das empresas com tecnologia segura e inovadora."
    }, {
      icon: Eye,
      t: "Visão",
      d: "Ser referência em soluções digitais e cibersegurança em Moçambique."
    }, {
      icon: Heart,
      t: "Valores",
      d: "Excelência, transparência, segurança e foco em resultados reais."
    }].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background brutal-border-thick brutal-shadow p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(v.icon, { size: 32, className: "mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl mb-2", children: v.t }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: v.d })
    ] }, v.t)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Como pensamos", title: "Engenharia + Segurança + Design", description: "A nossa abordagem combina três pilares essenciais para criar produtos digitais que duram." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid md:grid-cols-3 gap-6", children: [{
        n: "01",
        t: "Engenharia sólida",
        d: "Código limpo, escalável e mantido com as melhores práticas."
      }, {
        n: "02",
        t: "Segurança em primeiro",
        d: "Cibersegurança incorporada em cada camada do projeto."
      }, {
        n: "03",
        t: "Design com propósito",
        d: "Interfaces claras, rápidas e focadas em conversão."
      }].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick brutal-shadow p-6 bg-secondary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-3xl text-muted-foreground mb-2", children: p.n }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl mb-2", children: p.t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: p.d })
      ] }, p.n)) })
    ] }) })
  ] });
}
export {
  AboutPage as component
};
