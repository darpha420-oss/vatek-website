import { p as performance } from "../_libs/unenv.mjs";
import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { c as createRouter, u as useRouter, a as createRootRoute, b as createFileRoute, l as lazyRouteComponent, H as HeadContent, S as Scripts, d as useRouterState, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { O as getMediaFile, r as retryAfterMs, P as allow, Q as validateContact, R as saveContactMessage, S as deliverContactMessage, B as getSetting, s as saveArticle, G as slugify, k as getArticle, m as setArticleStatus, f as dbRun, g as publishDueArticles, o as listCategories, h as listArticles, H as listPublished, T as verifyAgentToken, l as logActivity } from "./contact-Df5qkRC0.mjs";
import { c as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./index.mjs";
import { basename, extname } from "node:path";
import { X, M as Menu, L as Linkedin, F as Facebook, I as Instagram, a as Mail, P as Phone, b as MapPin } from "../_libs/lucide-react.mjs";



import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";



import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const variantClasses = {
  primary: "bg-foreground text-background",
  cyan: "bg-[var(--cyan-neo)] text-foreground",
  green: "bg-[var(--green-neo)] text-foreground",
  white: "bg-background text-foreground"
};
const sizeClasses = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base md:text-lg"
};
const base = "inline-flex items-center justify-center gap-2 font-display uppercase tracking-wide brutal-border-thick brutal-shadow brutal-hover whitespace-nowrap";
function BrutalButton({
  variant = "primary",
  size = "md",
  children,
  className,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      className: cn(base, variantClasses[variant], sizeClasses[size], className),
      ...rest,
      children
    }
  );
}
function BrutalLink({
  variant = "primary",
  size = "md",
  children,
  className,
  to,
  external
}) {
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);
  if (external) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: to, className: classes, target: "_blank", rel: "noreferrer", children });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, className: classes, children });
}
const links = [
  { to: "/", label: "Início" },
  { to: "/servicos", label: "Serviços" },
  { to: "/solucoes", label: "Soluções" },
  { to: "/blog", label: "Blog" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contacto", label: "Contacto" }
];
function Header() {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-50 bg-background border-b-4 border-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 h-16 md:h-20 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 group", "aria-label": "VATEK - Início", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-foreground text-background flex items-center justify-center font-display text-lg brutal-shadow-sm border-2 border-foreground group-hover:bg-[var(--cyan-neo)] group-hover:text-foreground transition-colors", children: "V" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl tracking-tight", children: "VATEK" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: l.to,
          className: "px-3 py-2 font-display text-sm uppercase tracking-wide hover:bg-foreground hover:text-background transition-colors",
          activeProps: { className: "bg-[var(--cyan-neo)] text-foreground" },
          activeOptions: { exact: l.to === "/" },
          children: l.label
        },
        l.to
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalLink, { to: "/contacto", variant: "cyan", size: "md", children: "Solicitar Proposta" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setOpen((v) => !v),
          className: "lg:hidden brutal-border-thick bg-background p-2 brutal-shadow-sm",
          "aria-label": "Abrir menu",
          children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 20 })
        }
      )
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-t-4 border-foreground bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "px-4 py-4 flex flex-col gap-2", children: [
      links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: l.to,
          onClick: () => setOpen(false),
          className: "px-3 py-3 font-display text-base uppercase brutal-border-thick",
          activeProps: { className: "bg-[var(--cyan-neo)]" },
          activeOptions: { exact: l.to === "/" },
          children: l.label
        },
        l.to
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalLink, { to: "/contacto", variant: "primary", size: "md", className: "mt-2", children: "Solicitar Proposta" })
    ] }) })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-foreground text-background border-t-4 border-foreground mt-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-16 grid gap-12 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-[var(--cyan-neo)] text-foreground flex items-center justify-center font-display text-lg border-2 border-background", children: "V" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl", children: "VATEK" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-md text-background/80", children: "Empresa de tecnologia em Moçambique. Criamos websites profissionais, soluções de cibersegurança e infraestrutura digital para empresas que querem crescer." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "LinkedIn", className: "brutal-border-thick border-background p-3 hover:bg-[var(--cyan-neo)] hover:text-foreground transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { size: 18 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "Facebook", className: "brutal-border-thick border-background p-3 hover:bg-[var(--cyan-neo)] hover:text-foreground transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { size: 18 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "Instagram", className: "brutal-border-thick border-background p-3 hover:bg-[var(--cyan-neo)] hover:text-foreground transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 18 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg mb-4 text-[var(--cyan-neo)]", children: "Navegação" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-[var(--cyan-neo)]", children: "Início" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/servicos", className: "hover:text-[var(--cyan-neo)]", children: "Serviços" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/solucoes", className: "hover:text-[var(--cyan-neo)]", children: "Soluções" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "hover:text-[var(--cyan-neo)]", children: "Blog" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sobre", className: "hover:text-[var(--cyan-neo)]", children: "Sobre" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contacto", className: "hover:text-[var(--cyan-neo)]", children: "Contacto" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg mb-4 text-[var(--cyan-neo)]", children: "Contactos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:geral@vatek.co.mz", className: "hover:text-[var(--cyan-neo)]", children: "geral@vatek.co.mz" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+258875740709", className: "hover:text-[var(--cyan-neo)]", children: "+258 87 574 0709" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+258873432629", className: "hover:text-[var(--cyan-neo)]", children: "+258 87 343 2629" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Maputo, Moçambique" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t-2 border-background/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-8 py-6 flex flex-col md:flex-row gap-2 justify-between text-xs text-background/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " VATEK. Todos os direitos reservados."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Soluções tecnológicas, cibersegurança e websites em Moçambique." })
    ] }) })
  ] });
}
function LoadingScreen() {
  const [progress, setProgress] = reactExports.useState(0);
  const [done, setDone] = reactExports.useState(false);
  const [hidden, setHidden] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("vatek_loaded") === "1") {
      setHidden(true);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        sessionStorage.setItem("vatek_loaded", "1");
        setTimeout(() => setHidden(true), 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (hidden) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `fixed inset-0 z-[100] flex items-center justify-center bg-background transition-all duration-700 ${done ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100"}`,
      "aria-hidden": done,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-bg opacity-60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-[0.06]",
            style: {
              backgroundImage: "repeating-linear-gradient(0deg, var(--ink) 0 1px, transparent 1px 4px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CornerBrackets, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-[min(92vw,560px)] px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-[var(--cyan-neo)] brutal-border-thick brutal-shadow-sm px-3 py-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-70" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-foreground" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] tracking-widest uppercase", children: "Sistema · Online" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] tracking-widest uppercase text-muted-foreground hidden sm:inline", children: "MZ · v1.0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden brutal-border-thick brutal-shadow bg-background", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-6 py-8 sm:py-10 overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h1",
                {
                  className: "text-6xl sm:text-7xl md:text-8xl leading-none select-none",
                  style: { letterSpacing: "-0.04em" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block animate-[slide-up_0.7s_ease-out_both]", children: "VA" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "inline-block text-[var(--cyan-neo)] [text-shadow:3px_3px_0_var(--ink)] animate-[slide-up_0.7s_ease-out_0.1s_both]",
                        children: "TEK"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase text-muted-foreground animate-[fade-in_0.6s_ease-out_0.4s_both]", children: "Tecnologia · Cibersegurança · Websites" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-y-0 -left-1/3 w-1/3 pointer-events-none",
                  style: {
                    background: "linear-gradient(90deg, transparent, color-mix(in oklab, var(--cyan-neo) 55%, transparent), transparent)",
                    animation: "sweep 1.6s ease-in-out infinite"
                  }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t-4 border-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2 font-mono text-[11px] tracking-widest uppercase", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Inicializando" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tabular-nums", children: [
                  progress.toString().padStart(3, "0"),
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-3 w-full bg-secondary border-t-4 border-foreground relative overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full bg-foreground transition-[width] duration-100 ease-out",
                    style: { width: `${progress}%` }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0 stripes-bg opacity-20 pointer-events-none"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 font-mono text-[11px] sm:text-xs tracking-wider text-muted-foreground space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ConsoleLine, { delay: 0.1, text: "> conexao_segura :: estabelecida" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ConsoleLine, { delay: 0.35, text: "> modulos :: carregados" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ConsoleLine, { delay: 0.6, text: "> interface :: pronta" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes sweep {
          0% { transform: translateX(0); }
          100% { transform: translateX(500%); }
        }
        @keyframes slide-up {
          0% { transform: translateY(110%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes type-in {
          0% { opacity: 0; transform: translateX(-6px); }
          100% { opacity: 1; transform: translateX(0); }
        }
      ` })
      ]
    }
  );
}
function ConsoleLine({ text, delay }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "opacity-0",
      style: {
        animation: `type-in 0.4s ease-out ${delay}s forwards`
      },
      children: [
        text,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-2 h-3 bg-foreground/70 ml-1 align-middle animate-pulse" })
      ]
    }
  );
}
function CornerBrackets() {
  const cls = "absolute w-10 h-10 border-foreground pointer-events-none";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${cls} top-4 left-4 border-t-4 border-l-4` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${cls} top-4 right-4 border-t-4 border-r-4` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${cls} bottom-4 left-4 border-b-4 border-l-4` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${cls} bottom-4 right-4 border-b-4 border-r-4` })
  ] });
}
const appCss = "/assets/styles-m9qhVjLe.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-4 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-block bg-[var(--cyan-neo)] brutal-border-thick brutal-shadow px-6 py-2 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm tracking-widest", children: "ERROR 404" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl md:text-8xl", children: "404" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-2xl", children: "Página não encontrada" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "A página que procura não existe ou foi movida." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "inline-flex items-center justify-center bg-foreground text-background brutal-border-thick brutal-shadow brutal-hover px-6 py-3 font-display uppercase tracking-wide",
          children: "Voltar ao Início"
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
const Route$f = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "VATEK — Tecnologia, Cibersegurança e Websites em Moçambique" },
      {
        name: "description",
        content: "Empresa de tecnologia em Moçambique. Criação de websites profissionais, cibersegurança, IA e infraestrutura digital para empresas."
      },
      { name: "author", content: "VATEK" },
      { name: "theme-color", content: "#000000" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "VATEK" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preload", href: "/fonts/fonts.css", as: "style" },
      { rel: "stylesheet", href: "/fonts/fonts.css" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "pt", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname.startsWith("/admin")) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingScreen, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
const $$splitComponentImporter$b = () => import("./index-Ca5Iuyfd.mjs");
const Route$e = createFileRoute()({
  head: () => ({
    meta: [{
      title: "VATEK — Tecnologia, Cibersegurança e Websites em Moçambique"
    }, {
      name: "description",
      content: "VATEK é uma empresa de tecnologia em Moçambique especializada em criação de websites profissionais, cibersegurança, IA e soluções digitais."
    }, {
      property: "og:title",
      content: "VATEK — Soluções Tecnológicas em Moçambique"
    }, {
      property: "og:description",
      content: "Websites profissionais, cibersegurança e infraestrutura digital para empresas em Moçambique."
    }, {
      name: "keywords",
      content: "tecnologia em Moçambique, criação de websites profissionais, cibersegurança em Moçambique, empresa de TI Maputo, soluções digitais Moçambique, desenvolvimento web Maputo, inteligência artificial empresas, SOC Moçambique, infraestrutura IT, transformação digital"
    }, {
      name: "robots",
      content: "index, follow, max-image-preview:large"
    }, {
      name: "googlebot",
      content: "index, follow"
    }, {
      property: "og:locale",
      content: "pt_MZ"
    }, {
      property: "og:url",
      content: "https://www.vatek.co.mz/"
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:title",
      content: "VATEK — Tecnologia e Cibersegurança em Moçambique"
    }, {
      name: "twitter:description",
      content: "Websites profissionais, cibersegurança e soluções digitais para empresas em Moçambique."
    }, {
      name: "geo.region",
      content: "MZ"
    }, {
      name: "geo.placename",
      content: "Maputo"
    }],
    links: [{
      rel: "canonical",
      href: "https://www.vatek.co.mz/"
    }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Organization", "LocalBusiness"],
        name: "VATEK",
        url: "https://www.vatek.co.mz",
        description: "Empresa de tecnologia em Moçambique. Websites, cibersegurança e soluções digitais.",
        email: "geral@vatek.co.mz",
        telephone: "+258875740709",
        address: {
          "@type": "PostalAddress",
          addressCountry: "MZ",
          addressLocality: "Maputo"
        },
        areaServed: {
          "@type": "Country",
          name: "Moçambique"
        },
        contactPoint: [{
          "@type": "ContactPoint",
          telephone: "+258875740709",
          contactType: "customer service",
          email: "geral@vatek.co.mz",
          areaServed: "MZ",
          availableLanguage: ["Portuguese"]
        }, {
          "@type": "ContactPoint",
          telephone: "+258873432629",
          contactType: "customer service",
          areaServed: "MZ",
          availableLanguage: ["Portuguese"]
        }]
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./admin-CeUzIa2K.mjs");
const Route$d = createFileRoute()({
  head: () => ({
    meta: [{
      title: "VATEK AI-CMS"
    }, {
      name: "robots",
      content: "noindex, nofollow"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const faqs$3 = [{
  q: "A minha empresa em Moçambique precisa mesmo de cibersegurança?",
  a: "Se a sua empresa usa email, websites, faturação online ou dados de clientes, sim. Os ataques mais comuns — phishing, ransomware e fraudes por email — atingem empresas de qualquer dimensão, e Moçambique regista um aumento de fraudes digitais."
}, {
  q: "O que é um SOC e a VATEK oferece esse serviço?",
  a: "SOC (Security Operations Center) é uma central de monitorização de segurança. A VATEK acompanha eventos e ameaças nos sistemas da sua empresa 24/7, para detetar e responder a incidentes antes de causarem danos."
}, {
  q: "O que acontece se a minha empresa já foi atacada?",
  a: "A resposta a incidentes é prioritária: isolamos os sistemas afetados, investigamos a origem, removemos a ameaça e recuperamos a operação. Depois, aplicamos medidas para evitar repetição."
}, {
  q: "Fazem auditorias e testes de intrusão (pentests)?",
  a: "Sim. Realizamos análises de vulnerabilidades e pentests regulares, com relatório claro das falhas encontradas e um plano de correção por ordem de risco."
}];
const $$splitComponentImporter$9 = () => import("./ciberseguranca-mocambique-CjgMR344.mjs");
const Route$c = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Cibersegurança para Empresas em Moçambique | VATEK"
    }, {
      name: "description",
      content: "Cibersegurança em Moçambique: monitorização SOC 24/7, proteção contra ataques, análise de vulnerabilidades e resposta a incidentes para empresas em Maputo e todo o país."
    }, {
      name: "keywords",
      content: "cibersegurança Moçambique, cibersegurança Maputo, SOC Moçambique, proteção contra ransomware, auditoria de segurança informática, pentest Moçambique, segurança empresarial Moçambique"
    }, {
      property: "og:title",
      content: "Cibersegurança para Empresas em Moçambique | VATEK"
    }, {
      property: "og:description",
      content: "Monitorização 24/7, proteção contra ataques e resposta a incidentes para empresas moçambicanas."
    }, {
      property: "og:url",
      content: "https://www.vatek.co.mz/ciberseguranca-mocambique"
    }, {
      property: "og:type",
      content: "website"
    }],
    links: [{
      rel: "canonical",
      href: "https://www.vatek.co.mz/ciberseguranca-mocambique"
    }],
    scripts: [{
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
            addressLocality: "Maputo"
          }
        },
        areaServed: {
          "@type": "Country",
          name: "Moçambique"
        },
        url: "https://www.vatek.co.mz/ciberseguranca-mocambique"
      })
    }, {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs$3.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a
          }
        }))
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./contacto-HjMYqhzf.mjs");
const Route$b = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Contacto | VATEK — Solicitar Proposta em Moçambique"
    }, {
      name: "description",
      content: "Fale com a VATEK. Solicite uma proposta para websites, cibersegurança ou soluções digitais em Moçambique."
    }, {
      property: "og:title",
      content: "Contacto VATEK"
    }, {
      property: "og:description",
      content: "Solicite uma proposta personalizada para o seu projeto digital."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const faqs$2 = [{
  q: "A inteligência artificial serve para uma empresa pequena em Moçambique?",
  a: "Sim. Os casos reais abaixo mostram ganhos em empresas de várias dimensões: atendimento por WhatsApp, cotações automáticas e leitura de documentos são automações acessíveis que poupam horas de trabalho todos os dias."
}, {
  q: "A IA substitui os meus trabalhadores?",
  a: "O objetivo é retirar tarefas repetitivas — responder às mesmas perguntas, copiar dados entre sistemas, preencher formulários — para que a equipa se concentre em vendas, clientes e decisões. Nos casos reais, as pessoas passaram a fazer trabalho de maior valor."
}, {
  q: "Por onde começa um projeto de IA na minha empresa?",
  a: "Por um diagnóstico gratuito: mapeamos os processos que consomem mais tempo, escolhemos um ou dois com maior retorno e implementamos por etapas, medindo resultados antes de avançar."
}, {
  q: "Os meus dados ficam seguros?",
  a: "Sim. Desenhamos as soluções com controlo de acessos, dados protegidos e cumprimento das regras aplicáveis. A segurança faz parte do projeto desde o início, não é um acrescento."
}];
const $$splitComponentImporter$7 = () => import("./inteligencia-artificial-mocambique-Nie95KBq.mjs");
const Route$a = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Inteligência Artificial para Empresas em Moçambique | VATEK"
    }, {
      name: "description",
      content: "Inteligência artificial e automação para empresas em Moçambique: chatbots, atendimento 24/7, leitura de documentos e dashboards. Veja casos reais com resultados medidos."
    }, {
      name: "keywords",
      content: "inteligência artificial Moçambique, IA para empresas Moçambique, automação de processos Moçambique, chatbot WhatsApp Moçambique, automação empresarial Maputo, IA atendimento ao cliente"
    }, {
      property: "og:title",
      content: "Inteligência Artificial para Empresas em Moçambique | VATEK"
    }, {
      property: "og:description",
      content: "Automação e IA para empresas moçambicanas, com casos reais de processos que passaram de horas a minutos."
    }, {
      property: "og:url",
      content: "https://www.vatek.co.mz/inteligencia-artificial-mocambique"
    }, {
      property: "og:type",
      content: "website"
    }],
    links: [{
      rel: "canonical",
      href: "https://www.vatek.co.mz/inteligencia-artificial-mocambique"
    }],
    scripts: [{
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
            addressLocality: "Maputo"
          }
        },
        areaServed: {
          "@type": "Country",
          name: "Moçambique"
        },
        url: "https://www.vatek.co.mz/inteligencia-artificial-mocambique"
      })
    }, {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs$2.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a
          }
        }))
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const faqs$1 = [{
  q: "A minha empresa precisa de servidores próprios ou cloud?",
  a: "Depende do caso: sistemas críticos, custos em moeda estrangeira e qualidade da ligação pesam na decisão. Em Moçambique já existem opções de cloud local e regional. A VATEK avalia o seu cenário e recomenda a arquitetura certa — local, cloud ou híbrida."
}, {
  q: "O que acontece se um servidor falhar ou houver um ataque?",
  a: "Com backups testados e um plano de recuperação, os sistemas são restaurados rapidamente. O caso do Millennium bim abaixo mostra isso na prática: o banco desligou o data center principal e os clientes não deram conta."
}, {
  q: "Fazem suporte contínuo ou só a instalação?",
  a: "Oferecemos gestão contínua: monitorização, atualizações, backups e suporte técnico. O objetivo é prevenir paragens, não apenas reagir a elas."
}, {
  q: "Trabalham com empresas fora de Maputo?",
  a: "Sim, em todo o Moçambique. Grande parte do trabalho é feito remotamente, com deslocações quando o projeto exige presença física."
}];
const $$splitComponentImporter$6 = () => import("./it-infraestrutura-mocambique-5BL2MF-G.mjs");
const Route$9 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "IT & Infraestrutura para Empresas em Moçambique | VATEK"
    }, {
      name: "description",
      content: "IT e infraestrutura para empresas em Moçambique: redes, servidores, cloud, backups e suporte técnico contínuo. Casos reais de empresas moçambicanas com resultados."
    }, {
      name: "keywords",
      content: "infraestrutura IT Moçambique, suporte técnico empresas Moçambique, cloud Moçambique, backup empresarial Moçambique, redes e servidores Maputo, gestão de TI Moçambique"
    }, {
      property: "og:title",
      content: "IT & Infraestrutura para Empresas em Moçambique | VATEK"
    }, {
      property: "og:description",
      content: "Redes, servidores, cloud e suporte contínuo para empresas moçambicanas — com casos reais de continuidade operacional."
    }, {
      property: "og:url",
      content: "https://www.vatek.co.mz/it-infraestrutura-mocambique"
    }, {
      property: "og:type",
      content: "website"
    }],
    links: [{
      rel: "canonical",
      href: "https://www.vatek.co.mz/it-infraestrutura-mocambique"
    }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "IT & Infraestrutura para Empresas em Moçambique",
        serviceType: "Infraestrutura IT e suporte técnico",
        provider: {
          "@type": "LocalBusiness",
          name: "VATEK",
          url: "https://www.vatek.co.mz",
          telephone: "+258875740709",
          email: "geral@vatek.co.mz",
          address: {
            "@type": "PostalAddress",
            addressCountry: "MZ",
            addressLocality: "Maputo"
          }
        },
        areaServed: {
          "@type": "Country",
          name: "Moçambique"
        },
        url: "https://www.vatek.co.mz/it-infraestrutura-mocambique"
      })
    }, {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs$1.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a
          }
        }))
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./servicos-DK0cbydV.mjs");
const Route$8 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Serviços — Websites, Cibersegurança e IA | VATEK"
    }, {
      name: "description",
      content: "Serviços VATEK: criação de websites profissionais, cibersegurança, inteligência artificial e infraestrutura IT em Moçambique."
    }, {
      property: "og:title",
      content: "Serviços VATEK — Tecnologia para empresas"
    }, {
      property: "og:description",
      content: "Websites, cibersegurança, IA e infraestrutura IT para empresas em Moçambique."
    }, {
      name: "keywords",
      content: "criação de websites profissionais, cibersegurança em Moçambique, inteligência artificial empresas, infraestrutura IT"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./sobre-DgE59gVn.mjs");
const Route$7 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Sobre a VATEK | Empresa de Tecnologia em Moçambique"
    }, {
      name: "description",
      content: "A VATEK é uma empresa de tecnologia em Moçambique focada em websites, cibersegurança, IA e infraestrutura digital."
    }, {
      property: "og:title",
      content: "Sobre a VATEK"
    }, {
      property: "og:description",
      content: "Conheça a VATEK — equipa especializada em tecnologia, segurança e inovação digital em Moçambique."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./solucoes-Ch2NYDdl.mjs");
const Route$6 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Soluções Digitais por Setor | VATEK Moçambique"
    }, {
      name: "description",
      content: "Soluções tecnológicas VATEK para empresas, comércio, educação, saúde e indústria em Moçambique."
    }, {
      property: "og:title",
      content: "Soluções Digitais — VATEK"
    }, {
      property: "og:description",
      content: "Soluções por setor: tecnologia, segurança e websites para o seu negócio."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const faqs = [{
  q: "Quanto custa um website profissional em Moçambique?",
  a: "O preço depende do tipo de projeto: um site institucional, uma loja online ou uma landing page têm âmbitos diferentes. A VATEK prepara uma proposta personalizada após um diagnóstico gratuito, sem compromisso."
}, {
  q: "Quanto tempo demora a criar um website?",
  a: "Depende da dimensão e dos conteúdos. Após o diagnóstico, a VATEK apresenta um plano com prazos concretos para desenho, desenvolvimento, revisão e lançamento."
}, {
  q: "O website fica otimizado para o Google?",
  a: "Sim. Todos os websites VATEK incluem SEO técnico: meta tags, sitemap, dados estruturados, velocidade de carregamento e adaptação a telemóveis."
}, {
  q: "A VATEK faz manutenção depois do lançamento?",
  a: "Sim. Oferecemos suporte técnico contínuo, atualizações e monitorização para manter o site rápido, seguro e sempre online."
}];
const $$splitComponentImporter$2 = () => import("./websites-mocambique-MYqC76hk.mjs");
const Route$5 = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Criação de Websites em Moçambique — Sites Profissionais | VATEK"
    }, {
      name: "description",
      content: "Criação de websites profissionais em Moçambique: sites empresariais, lojas online e landing pages otimizadas para SEO e conversão. Para empresas de Maputo à Beira, Nampula e todo o país. Diagnóstico gratuito."
    }, {
      name: "keywords",
      content: "criação de websites Moçambique, criação de sites Moçambique, desenvolvimento web Moçambique, websites profissionais Moçambique, loja online Moçambique, empresa de websites Moçambique, criação de websites Maputo, desenvolvimento web Beira, websites Nampula"
    }, {
      property: "og:title",
      content: "Criação de Websites em Moçambique | VATEK"
    }, {
      property: "og:description",
      content: "Sites empresariais, e-commerce e landing pages profissionais para empresas em todo o Moçambique. Rápidos, seguros e otimizados para o Google."
    }, {
      property: "og:url",
      content: "https://www.vatek.co.mz/websites-mocambique"
    }, {
      property: "og:type",
      content: "website"
    }],
    links: [{
      rel: "canonical",
      href: "https://www.vatek.co.mz/websites-mocambique"
    }],
    scripts: [{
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
            addressLocality: "Maputo"
          }
        },
        areaServed: {
          "@type": "Country",
          name: "Moçambique"
        },
        url: "https://www.vatek.co.mz/websites-mocambique"
      })
    }, {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a
          }
        }))
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
function securityHeaders(dev) {
  const csp = [
    "default-src 'self'",
    // TanStack Start emite <script> inline de streaming; sem hash por resposta.
    `script-src 'self' 'unsafe-inline'${""}`,
    // Tailwind + componentes usam style inline (style="...").
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    `connect-src 'self'${""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...["upgrade-insecure-requests"]
  ].join("; ");
  const headers = {
    "content-security-policy": csp,
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "strict-origin-when-cross-origin",
    "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()"
  };
  headers["strict-transport-security"] = "max-age=63072000; includeSubDomains";
  return headers;
}
function mediaSecurityHeaders() {
  return {
    "content-security-policy": "default-src 'none'; sandbox",
    "x-content-type-options": "nosniff"
  };
}
const AGENT_MAX_PER_MIN = 60;
const AGENT_WINDOW_MS = 6e4;
function json$1(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...securityHeaders() }
  });
}
async function checkAuth(request) {
  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : void 0;
  const authorized = token ? await verifyAgentToken(token) : false;
  if (!authorized || !token) {
    const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for") ?? "local";
    await logActivity("unauthorized", "api_agent", null, `token inválido/ausente · ${ip}`, "anonymous");
    return { ok: false, error: "unauthorized", status: 401 };
  }
  if (!await allow(`agent:${token.slice(-12)}`, AGENT_MAX_PER_MIN, AGENT_WINDOW_MS)) {
    return { ok: false, error: "rate limited", status: 429 };
  }
  return { ok: true };
}
async function settingsSnapshot() {
  const [site_name, tone, keywords, approval_mode, auto_publish, rules] = await Promise.all([
    getSetting("site_name"),
    getSetting("agent_tone"),
    getSetting("agent_keywords"),
    getSetting("approval_mode"),
    getSetting("auto_publish"),
    getSetting("agent_rules")
  ]);
  return { site_name, tone, keywords, approval_mode, auto_publish, rules };
}
const Route$4 = createFileRoute()({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const auth = await checkAuth(request);
        if (!auth.ok) return json$1({ ok: false, error: auth.error }, auth.status);
        await publishDueArticles();
        const [settings, categories, drafts, published] = await Promise.all([
          settingsSnapshot(),
          listCategories(),
          listArticles({ status: "draft", limit: 50 }),
          listPublished(50)
        ]);
        return json$1({
          ok: true,
          settings,
          categories: categories.map((c) => ({ id: c.id, name: c.name })),
          drafts: drafts.map((a) => ({ id: a.id, title: a.title, slug: a.slug })),
          published: published.map((a) => ({ id: a.id, title: a.title, slug: a.slug }))
        });
      },
      POST: async ({ request }) => {
        const auth = await checkAuth(request);
        if (!auth.ok) return json$1({ ok: false, error: auth.error }, auth.status);
        let body;
        try {
          body = await request.json();
        } catch {
          return json$1({ ok: false, error: "invalid json" }, 400);
        }
        const action = String(body.action ?? "");
        if (action === "create") {
          const title = String(body.title ?? "").trim();
          if (!title) return json$1({ ok: false, error: "title required" }, 400);
          const categoryId = body.category_id ? Number(body.category_id) : null;
          const keywords = String(body.keywords ?? await getSetting("agent_keywords") ?? "");
          const article = await saveArticle(
            {
              title,
              slug: body.slug ? String(body.slug) : slugify(title),
              excerpt: String(body.excerpt ?? ""),
              content: String(body.content ?? ""),
              categoryId,
              status: "draft",
              seoTitle: String(body.seo_title ?? title),
              seoDescription: String(body.seo_description ?? ""),
              keywords,
              author: "OpenBot"
            },
            "agent"
          );
          return json$1({ ok: true, article: { id: article.id, slug: article.slug, status: article.status } });
        }
        if (action === "publish") {
          const id = Number(body.id);
          const article = await getArticle(id);
          if (!article) return json$1({ ok: false, error: "not found" }, 404);
          if (await getSetting("approval_mode") === "manual" && article.status !== "approved") {
            return json$1(
              { ok: false, error: "approval required", hint: "Approve the article in the panel first." },
              409
            );
          }
          const updated = await setArticleStatus(id, "published", "agent");
          return json$1({ ok: true, article: { id: updated?.id, status: updated?.status } });
        }
        if (action === "schedule") {
          const id = Number(body.id);
          const when = String(body.scheduled_at ?? "");
          if (!when) return json$1({ ok: false, error: "scheduled_at required" }, 400);
          const article = await getArticle(id);
          if (!article) return json$1({ ok: false, error: "not found" }, 404);
          await setArticleStatus(id, "scheduled", "agent");
          await dbRun("UPDATE articles SET scheduled_at = ? WHERE id = ?", [when, id]);
          return json$1({ ok: true, article: { id, status: "scheduled", scheduled_at: when } });
        }
        if (action === "run-scheduler") {
          return json$1({ ok: true, published: await publishDueArticles() });
        }
        return json$1({ ok: false, error: "unknown action" }, 400);
      }
    }
  }
});
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...securityHeaders() }
  });
}
const CONTACT_MAX_PER_IP = 5;
const CONTACT_WINDOW_MS = 60 * 6e4;
function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("cf-connecting-ip") ?? "local";
}
const Route$3 = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body;
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "Pedido inválido." }, 400);
        }
        if (String(body.website ?? "").trim()) return json({ ok: true, delivered: false });
        const ip = clientIp(request);
        const waitMs = await retryAfterMs(`contact:${ip}`);
        if (!await allow(`contact:${ip}`, CONTACT_MAX_PER_IP, CONTACT_WINDOW_MS)) {
          const waitMin = Math.ceil((waitMs || CONTACT_WINDOW_MS) / 6e4) || 60;
          return json(
            { ok: false, error: `Demasiados pedidos. Tente novamente dentro de ${waitMin} minutos.` },
            429
          );
        }
        const input = {
          name: String(body.name ?? ""),
          email: String(body.email ?? ""),
          phone: String(body.phone ?? ""),
          company: String(body.company ?? ""),
          service: String(body.service ?? ""),
          message: String(body.message ?? "")
        };
        const error = validateContact(input);
        if (error) return json({ ok: false, error }, 400);
        try {
          const row = await saveContactMessage(input);
          const delivery = await deliverContactMessage(row);
          return json({ ok: true, delivered: delivery.delivered, id: row.id });
        } catch (err) {
          if (err instanceof Error && err.message.startsWith("Demasiadas")) {
            return json({ ok: false, error: err.message }, 429);
          }
          console.error("[contact] falha ao processar mensagem:", err);
          return json(
            { ok: false, error: "Não foi possível processar a mensagem. Tente novamente." },
            500
          );
        }
      }
    }
  }
});
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const login = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("47ca45a4ca2b9ceb9125f1af7117fc5c848ef20dc005605c4288f02ee3071f71"));
const logout = createServerFn({
  method: "POST"
}).handler(createSsrRpc("4692e0eb13673fcebcf2539ed9f5e36f74ebc3c4827b788abad562f8f34453ab"));
const getSession = createServerFn({
  method: "GET"
}).handler(createSsrRpc("38fd97d29f58e61df26dbdf3400ecf9b4a25cdbf76426e5dbee58e2762e5b8cb"));
const getDashboard = createServerFn({
  method: "GET"
}).handler(createSsrRpc("bc723fda080128551f2ac80945ccc98a5ecff47a9f072a4b05a4f528afac3307"));
const listArticlesFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(createSsrRpc("d48f29195d9e7fe31389191d5b3e057f7ed7ce252f59a310cd2cc1384c8665e3"));
createServerFn({
  method: "GET"
}).validator((data) => data).handler(createSsrRpc("cf4e1a78ea947cb563988670021530787cfe31c5b30336fac07f2af284409102"));
const saveArticleFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("6b0115a09e56433f2d2d99b38b21ba31527f5a36498123e2a86e336d8069a183"));
const setArticleStatusFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("ac37ca8d80979bc3d37b0d445d49d571a2b3c237f130fbac96c1c29385ce6ccb"));
const deleteArticleFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("43d13819498f2edb2d7a16283c4b9de26525112881794f97c1df716b73d56ab1"));
const listCategoriesFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("281ed61e3c13b842a711ec81f3b7df71f8702f85bf447388bd77251f5e7e822f"));
const saveCategoryFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("fc9c7e85936908243e0811d083e18d944d69e70c76aa41baf13b1291837ab267"));
const deleteCategoryFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("71f02ba9edeae4d1a0b1680f2e5a620a5311610662c1aad87524c0cf6e92ebfa"));
const listTagsFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("d20b15592fe9e09d0f06d62f1359d4bea3316277c97d829d4176f3d4ff9920db"));
const saveTagFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("c2b2d5316d9cb01945abb9adfb4e14a4dc2a08669a8557bdd2bea5415f780240"));
const deleteTagFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("606851ecf172d6e6fdf7d78881021857cfc549afd84f3a4dca9076e1d47d36e1"));
const listMediaFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("4222e9cda91ed80bfe8cb13c11c483b31adbfe26785428acd62b7148db8fdbb7"));
const uploadMediaFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("4bfb9e3c5f23c444ea3f9c4d6664023d3a83b1a8670fecaaa97a116051b47a76"));
const deleteMediaFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("b357b979e4a03d8692f151813e576812c83f31f5856ba93cbd64d4a5459f6731"));
const listActivityFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("ea6409c8ed08e2e6a0f65bd5b7a387fcf097b89745441d47d334c5a9ccea55b1"));
const getSettingsFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("eb9f23f9a474f9445cff60de7641384b6421b840d19f0a0978b97b9aeb79d9f6"));
const saveSettingsFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("db32b68cc62264630083dfcbbddb0d942aedafd3213190af437dde2518e2310e"));
const listTokensFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("809184fd78597e1de2040121e7c22f3c11cfb989d1ad2e3d1d61d04cb89fc2ff"));
const createTokenFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("0c5b8799e3fcc8e49dd469ced0625527c6ed290ab8012711d5322f0343ba8265"));
const revokeTokenFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("40715fa5d84b395444d5ff2218ed719c8c951afb67d21c58b7c13b124d149989"));
const generateDraftFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("5b247bf2c0b334ec441432f2b8617f78e430fade4fbb6d3b42b24e4aa569b922"));
const runSchedulerFn = createServerFn({
  method: "POST"
}).handler(createSsrRpc("123a78072d2b69539065039b1480fc8363824da2e55e00a54740871c1b738ff3"));
const listPublishedFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("30201f49b6a93fdab83c51c0e77bcc8d6f93c004f5ae83695169406c59c45e76"));
const getPublishedFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(createSsrRpc("4496d6d94a1e05ee58c852af171157542869d276daca8ce146d2ed95e6ac2a3d"));
const getRelatedFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(createSsrRpc("9539d371fee6d0f55a2817d388544dcb838aaec0e3b0bbc651c271cc6c0318ec"));
const listContactMessagesFn = createServerFn({
  method: "GET"
}).handler(createSsrRpc("333b4b2ee8b4c1a3b98c03543626fe036e52733df2514f6df7bb176beb4ab4a1"));
const setContactMessageStatusFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("d877be84f984f233e119f3c31823488be80366ac15ca3c9f52114609d58d9bf2"));
const deleteContactMessageFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createSsrRpc("b32e04f29242995ea504ded2017e76e8e87b928f58d02bab0ff2471b345fbbfd"));
const $$splitComponentImporter$1 = () => import("./blog.index-9cSAi_Nl.mjs");
const Route$2 = createFileRoute()({
  loader: async () => ({
    posts: await listPublishedFn()
  }),
  head: () => ({
    meta: [{
      title: "Blog VATEK — Tecnologia, Cibersegurança e Transformação Digital"
    }, {
      name: "description",
      content: "Notícias e artigos sobre IA, cibersegurança, tecnologia e transformação digital em Moçambique e em África."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./blog._slug-DcbEkPTz.mjs");
const Route$1 = createFileRoute()({
  loader: async ({
    params
  }) => {
    const post = await getPublishedFn({
      data: {
        slug: params.slug
      }
    });
    const related = post ? await getRelatedFn({
      data: {
        slug: params.slug
      }
    }) : [];
    return {
      post,
      related
    };
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData?.post ? [{
      title: `${loaderData.post.seo_title || loaderData.post.title} | VATEK`
    }, {
      name: "description",
      content: loaderData.post.seo_description || loaderData.post.excerpt
    }, {
      name: "keywords",
      content: loaderData.post.keywords
    }, {
      property: "og:title",
      content: loaderData.post.title
    }, {
      property: "og:description",
      content: loaderData.post.seo_description || loaderData.post.excerpt
    }, {
      property: "og:type",
      content: "article"
    }] : [{
      title: "Artigo não encontrado | VATEK"
    }],
    links: loaderData?.post ? [{
      rel: "canonical",
      href: `https://www.vatek.co.mz/blog/${loaderData.post.slug}`
    }] : [],
    scripts: loaderData?.post ? [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: loaderData.post.title,
        description: loaderData.post.seo_description || loaderData.post.excerpt,
        datePublished: loaderData.post.published_at,
        dateModified: loaderData.post.updated_at,
        author: {
          "@type": "Organization",
          name: "VATEK"
        },
        publisher: {
          "@type": "Organization",
          name: "VATEK",
          url: "https://www.vatek.co.mz"
        },
        mainEntityOfPage: `https://www.vatek.co.mz/blog/${loaderData.post.slug}`,
        keywords: loaderData.post.keywords
      })
    }] : []
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif"
};
const Route = createFileRoute()({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const filename = basename(params.filename);
        const file = await getMediaFile(filename);
        if (!file) return new Response("Not found", { status: 404 });
        const contentType = MIME[extname(filename).toLowerCase()] ?? file.contentType ?? "application/octet-stream";
        return new Response(file.body, {
          headers: {
            "content-type": contentType,
            "cache-control": "public, max-age=3600",
            ...mediaSecurityHeaders()
          }
        });
      }
    }
  }
});
const IndexRoute = Route$e.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$f
});
const AdminRoute = Route$d.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$f
});
const CibersegurancaMocambiqueRoute = Route$c.update({
  id: "/ciberseguranca-mocambique",
  path: "/ciberseguranca-mocambique",
  getParentRoute: () => Route$f
});
const ContactoRoute = Route$b.update({
  id: "/contacto",
  path: "/contacto",
  getParentRoute: () => Route$f
});
const InteligenciaArtificialMocambiqueRoute = Route$a.update({
  id: "/inteligencia-artificial-mocambique",
  path: "/inteligencia-artificial-mocambique",
  getParentRoute: () => Route$f
});
const ItInfraestruturaMocambiqueRoute = Route$9.update({
  id: "/it-infraestrutura-mocambique",
  path: "/it-infraestrutura-mocambique",
  getParentRoute: () => Route$f
});
const ServicosRoute = Route$8.update({
  id: "/servicos",
  path: "/servicos",
  getParentRoute: () => Route$f
});
const SobreRoute = Route$7.update({
  id: "/sobre",
  path: "/sobre",
  getParentRoute: () => Route$f
});
const SolucoesRoute = Route$6.update({
  id: "/solucoes",
  path: "/solucoes",
  getParentRoute: () => Route$f
});
const WebsitesMocambiqueRoute = Route$5.update({
  id: "/websites-mocambique",
  path: "/websites-mocambique",
  getParentRoute: () => Route$f
});
const ApiAgentRoute = Route$4.update({
  id: "/api/agent",
  path: "/api/agent",
  getParentRoute: () => Route$f
});
const ApiContactRoute = Route$3.update({
  id: "/api/contact",
  path: "/api/contact",
  getParentRoute: () => Route$f
});
const BlogIndexRoute = Route$2.update({
  id: "/blog/",
  path: "/blog/",
  getParentRoute: () => Route$f
});
const BlogSlugRoute = Route$1.update({
  id: "/blog/$slug",
  path: "/blog/$slug",
  getParentRoute: () => Route$f
});
const MediaFilenameRoute = Route.update({
  id: "/media/$filename",
  path: "/media/$filename",
  getParentRoute: () => Route$f
});
const rootRouteChildren = {
  IndexRoute,
  AdminRoute,
  CibersegurancaMocambiqueRoute,
  ContactoRoute,
  InteligenciaArtificialMocambiqueRoute,
  ItInfraestruturaMocambiqueRoute,
  ServicosRoute,
  SobreRoute,
  SolucoesRoute,
  WebsitesMocambiqueRoute,
  ApiAgentRoute,
  ApiContactRoute,
  BlogSlugRoute,
  MediaFilenameRoute,
  BlogIndexRoute
};
const routeTree = Route$f._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({ error, reset }) {
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-8 w-8 text-destructive",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "An unexpected error occurred. Please try again." }),
    false,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const getRouter = () => {
  const router2 = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  deleteCategoryFn as A,
  BrutalLink as B,
  saveTagFn as C,
  deleteTagFn as D,
  faqs$3 as E,
  faqs$2 as F,
  faqs$1 as G,
  cn as H,
  faqs as I,
  Route$1 as J,
  router as K,
  Route$2 as R,
  BrutalButton as a,
  login as b,
  listCategoriesFn as c,
  deleteContactMessageFn as d,
  listTagsFn as e,
  listMediaFn as f,
  getSession as g,
  listArticlesFn as h,
  deleteMediaFn as i,
  listActivityFn as j,
  saveSettingsFn as k,
  logout as l,
  createTokenFn as m,
  revokeTokenFn as n,
  generateDraftFn as o,
  getDashboard as p,
  listContactMessagesFn as q,
  runSchedulerFn as r,
  setContactMessageStatusFn as s,
  saveArticleFn as t,
  uploadMediaFn as u,
  getSettingsFn as v,
  listTokensFn as w,
  setArticleStatusFn as x,
  deleteArticleFn as y,
  saveCategoryFn as z
};
