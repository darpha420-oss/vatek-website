import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { R as Route$2, B as BrutalLink } from "./router-BdED3Q_g.mjs";



import "./index.mjs";


import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";

import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/unenv.mjs";

import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./contact-Df5qkRC0.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




function PostCard({
  post,
  featured = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: `brutal-border-thick bg-background p-4 brutal-hover ${featured ? "brutal-shadow-sm" : ""}`, children: [
    post.cover_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: post.cover_image, alt: post.title, className: "mb-4 h-40 w-full border-2 border-foreground object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground", children: [
      featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-foreground px-1 text-[var(--cyan-neo)]", children: "Destaque" }),
      post.category_name && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--cyan-neo)] px-1 text-foreground", children: post.category_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.published_at?.slice(0, 10) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "· ",
        post.views,
        " vistas"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: `font-display leading-tight ${featured ? "text-2xl" : "text-xl"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/$slug", params: {
      slug: post.slug
    }, className: "hover:underline", children: post.title }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 line-clamp-3 text-sm text-muted-foreground", children: post.excerpt }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/$slug", params: {
      slug: post.slug
    }, className: "mt-4 inline-block font-display text-xs uppercase tracking-wide underline decoration-2 underline-offset-4 hover:text-[var(--cyan-neo)]", children: "Ler artigo →" })
  ] });
}
function BlogIndex() {
  const {
    posts
  } = Route$2.useLoaderData();
  const [query, setQuery] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("all");
  const categories = reactExports.useMemo(() => {
    const counts = /* @__PURE__ */ new Map();
    for (const post of posts) {
      if (post.category_name) counts.set(post.category_name, (counts.get(post.category_name) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], "pt"));
  }, [posts]);
  const filtering = query.trim() !== "" || category !== "all";
  const filtered = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== "all" && post.category_name !== category) return false;
      if (!q) return true;
      return [post.title, post.excerpt, post.category_name ?? "", post.keywords, post.tags].join(" ").toLowerCase().includes(q);
    });
  }, [posts, query, category]);
  const featured = posts.filter((post) => post.featured === 1).slice(0, 3);
  const grid = filtering ? filtered : filtered.filter((post) => post.featured !== 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-16 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: "Conhecimento VATEK" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-6xl", children: "Blog" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-xl text-muted-foreground", children: "Notícias e análises sobre IA, cibersegurança e transformação digital para empresas em Moçambique." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalLink, { to: "/contacto", variant: "cyan", children: "Falar com a VATEK" })
    ] }),
    !filtering && featured.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: "Em destaque" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: featured.map((post) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { post, featured: true }, post.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 brutal-border-thick bg-background p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "blog-search", className: "mb-2 block font-mono text-xs uppercase tracking-widest", children: "Pesquisar notícias" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "blog-search", type: "search", value: query, onChange: (event) => setQuery(event.target.value), placeholder: "Ex.: IA, vulnerabilidade, Moçambique…", className: "w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setCategory("all"), className: `border-2 border-foreground px-3 py-1 font-mono text-xs uppercase tracking-wide ${category === "all" ? "bg-foreground text-[var(--cyan-neo)]" : "bg-background hover:bg-secondary"}`, children: [
          "Todas (",
          posts.length,
          ")"
        ] }),
        categories.map(([name, count]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setCategory(name), className: `border-2 border-foreground px-3 py-1 font-mono text-xs uppercase tracking-wide ${category === name ? "bg-foreground text-[var(--cyan-neo)]" : "bg-background hover:bg-secondary"}`, children: [
          name,
          " (",
          count,
          ")"
        ] }, name))
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: [
      filtered.length,
      " ",
      filtered.length === 1 ? "artigo" : "artigos",
      category !== "all" ? ` · ${category}` : "",
      query.trim() ? ` · “${query.trim()}”` : ""
    ] }),
    grid.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "brutal-border-thick p-8 font-mono text-sm", children: "Nenhum artigo encontrado. Experimente outra pesquisa ou categoria." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: grid.map((post) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { post }, post.id)) })
  ] });
}
export {
  BlogIndex as component
};
