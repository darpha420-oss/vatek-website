import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { S as SectionHeading } from "./SectionHeading-DNzAxPb8.mjs";
import { a as BrutalButton } from "./router-BdED3Q_g.mjs";



import "./index.mjs";

import { a as Mail, P as Phone, b as MapPin, C as CircleCheck, t as Send } from "../_libs/lucide-react.mjs";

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




function ContactPage() {
  const [status, setStatus] = reactExports.useState("idle");
  const [delivered, setDelivered] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Contacto", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Vamos ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block", children: "conversar" })
    ] }), description: "Conte-nos o seu projeto. Respondemos em até 24 horas com uma proposta personalizada." }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b-4 border-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContactInfo, { icon: Mail, title: "Email", value: "geral@vatek.co.mz", href: "mailto:geral@vatek.co.mz", color: "bg-[var(--cyan-neo)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContactInfo, { icon: Phone, title: "Telefone", value: "+258 87 574 0709", href: "tel:+258875740709", color: "bg-[var(--green-neo)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContactInfo, { icon: Phone, title: "Telefone Alternativo", value: "+258 87 343 2629", href: "tel:+258873432629", color: "bg-[var(--green-neo)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContactInfo, { icon: MapPin, title: "Localização", value: "Maputo, Moçambique", color: "bg-foreground text-background" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-7", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 -left-3 w-full h-full bg-foreground hidden md:block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const payload = Object.fromEntries(new FormData(form).entries());
          setStatus("sending");
          setError("");
          try {
            const response = await fetch("/api/contact", {
              method: "POST",
              headers: {
                "content-type": "application/json"
              },
              body: JSON.stringify(payload)
            });
            const result = await response.json();
            if (!response.ok || !result.ok) throw new Error(result.error ?? "Não foi possível enviar a mensagem.");
            setDelivered(Boolean(result.delivered));
            setStatus("sent");
          } catch (err) {
            setError(err instanceof Error ? err.message : "Não foi possível enviar a mensagem.");
            setStatus("error");
          }
        }, className: "relative bg-background brutal-border-thick p-8 md:p-10 space-y-5", children: status === "sent" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-16 h-16 bg-[var(--green-neo)] brutal-border-thick mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 32 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-3xl mb-2", children: "Mensagem recebida!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: delivered ? "A sua mensagem foi entregue em geral@vatek.co.mz. Entraremos em contacto em breve." : "Guardámos a sua mensagem e entraremos em contacto em breve." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-mono text-xs text-muted-foreground", children: "Para uma resposta mais rápida: +258 87 574 0709" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", className: "hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
            "Website",
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "website", tabIndex: -1, autoComplete: "off" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nome", id: "nome", name: "name", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", id: "email", name: "email", type: "email", required: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Telefone", id: "telefone", name: "phone", type: "tel" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Empresa", id: "empresa", name: "company" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "servico", className: "block font-mono text-xs uppercase tracking-widest mb-2", children: "Serviço de interesse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "servico", name: "service", className: "w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Criação de Websites" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Cibersegurança" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Inteligência Artificial" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "IT & Infraestrutura" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Outro" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "mensagem", className: "block font-mono text-xs uppercase tracking-widest mb-2", children: "Mensagem" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "mensagem", name: "message", rows: 5, required: true, minLength: 10, maxLength: 5e3, className: "w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary resize-none", placeholder: "Conte-nos sobre o seu projeto..." })
          ] }),
          status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-destructive", children: [
            error,
            " — pode também escrever diretamente para geral@vatek.co.mz."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalButton, { type: "submit", variant: "cyan", size: "lg", className: "w-full", disabled: status === "sending", children: [
            status === "sending" ? "A enviar..." : "Enviar mensagem",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 18 })
          ] })
        ] }) })
      ] }) })
    ] }) })
  ] });
}
function Field({
  label,
  id,
  name,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: id, className: "block font-mono text-xs uppercase tracking-widest mb-2", children: [
      label,
      " ",
      required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id, name: name ?? id, type, required, className: "w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary" })
  ] });
}
function ContactInfo({
  icon: Icon,
  title,
  value,
  href,
  color
}) {
  const content = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${color} brutal-border-thick brutal-shadow p-6 brutal-hover flex items-start gap-4`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 bg-background text-foreground border-3 border-foreground flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase tracking-widest opacity-70", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl mt-1", children: value })
    ] })
  ] });
  if (href) return /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, className: "block", children: content });
  return content;
}
export {
  ContactPage as component
};
