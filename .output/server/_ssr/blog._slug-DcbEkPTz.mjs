import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { J as Route$1 } from "./router-BdED3Q_g.mjs";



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




function safeHref(href) {
  const trimmed = href.trim();
  if (/^(https?:|mailto:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return trimmed;
  return null;
}
function inline(text, keyPrefix) {
  const nodes = [];
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
  let last = 0;
  let match;
  let i = 0;
  while (match = pattern.exec(text)) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[2] && match[3]) {
      const href = safeHref(match[3]);
      if (href) {
        const external = /^https?:/i.test(href);
        nodes.push(
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href,
              className: "underline decoration-2 underline-offset-2 hover:text-[var(--cyan-neo)]",
              ...external ? { target: "_blank", rel: "noreferrer" } : {},
              children: match[2]
            },
            key
          )
        );
      } else {
        nodes.push(match[2]);
      }
    } else if (match[4]) {
      nodes.push(/* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: match[4] }, key));
    } else if (match[5]) {
      nodes.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "bg-secondary px-1 font-mono text-sm", children: match[5] }, key)
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
function Markdown({ content }) {
  const lines = content.split(/\r?\n/);
  const blocks = [];
  let list = [];
  let paragraph = [];
  const flushList = () => {
    if (list.length) {
      blocks.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "my-4 list-disc space-y-1 pl-6", children: list.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: inline(item, `li-${blocks.length}-${i}`) }, i)) }, `ul-${blocks.length}`)
      );
      list = [];
    }
  };
  const flushParagraph = () => {
    if (paragraph.length) {
      const text = paragraph.join(" ");
      blocks.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "my-4 leading-relaxed", children: inline(text, `p-${blocks.length}`) }, `p-${blocks.length}`)
      );
      paragraph = [];
    }
  };
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      flushParagraph();
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      list.push(trimmed.replace(/^[-*]\s+/, ""));
      continue;
    }
    if (trimmed.startsWith(">")) {
      flushList();
      flushParagraph();
      blocks.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "my-4 border-l-4 border-foreground bg-secondary p-3 font-mono text-sm", children: inline(trimmed.replace(/^>\s?/, ""), `q-${blocks.length}`) }, `q-${blocks.length}`)
      );
      continue;
    }
    const heading = /^(#{2,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flushList();
      flushParagraph();
      const level = heading[1].length;
      const text = heading[2];
      blocks.push(
        level === 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-10 mb-3 font-display text-2xl md:text-3xl", children: inline(text, `h2-${blocks.length}`) }, `h-${blocks.length}`) : /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 mb-2 font-display text-xl", children: inline(text, `h3-${blocks.length}`) }, `h-${blocks.length}`)
      );
      continue;
    }
    const numbered = /^(\d+)\.\s+/.exec(trimmed);
    if (numbered) {
      flushParagraph();
      list.push(trimmed.replace(/^\d+\.\s+/, ""));
      continue;
    }
    paragraph.push(trimmed);
  }
  flushList();
  flushParagraph();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: blocks });
}
function ShareBar({
  title,
  url
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const text = encodeURIComponent(`${title} — VATEK`);
  const encoded = encodeURIComponent(url);
  const links = [{
    label: "WhatsApp",
    href: `https://wa.me/?text=${text}%20${encoded}`
  }, {
    label: "X",
    href: `https://twitter.com/intent/tweet?text=${text}&url=${encoded}`
  }, {
    label: "Facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`
  }, {
    label: "LinkedIn",
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`
  }];
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const area = document.createElement("textarea");
      area.value = url;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-2 border-y-2 border-foreground py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-2 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: "Partilhar" }),
    links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: link.href, target: "_blank", rel: "noopener noreferrer", className: "border-2 border-foreground bg-background px-3 py-1 font-mono text-xs uppercase tracking-wide hover:bg-[var(--cyan-neo)]", children: link.label }, link.label)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: copy, className: "border-2 border-foreground bg-background px-3 py-1 font-mono text-xs uppercase tracking-wide hover:bg-[var(--cyan-neo)]", children: copied ? "Link copiado ✓" : "Copiar link" })
  ] });
}
function BlogPost() {
  const {
    post,
    related
  } = Route$1.useLoaderData();
  if (!post) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-4 py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Artigo não encontrado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Este artigo não existe ou ainda não foi publicado." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "mt-6 inline-block font-display uppercase underline", children: "Voltar ao blog" })
    ] });
  }
  const shareUrl = post.canonical || `https://www.vatek.co.mz/blog/${post.slug}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "mx-auto max-w-3xl px-4 py-16 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "font-mono text-xs uppercase tracking-widest text-muted-foreground hover:underline", children: "← Blog" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground", children: [
      post.category_name && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[var(--cyan-neo)] px-1 text-foreground", children: post.category_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.published_at?.slice(0, 10) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "· ",
        post.views,
        " vistas"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl leading-none md:text-5xl", children: post.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 border-l-4 border-foreground pl-3 text-muted-foreground", children: post.excerpt }),
    post.cover_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: post.cover_image, alt: post.title, className: "mt-8 w-full border-4 border-foreground object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ShareBar, { title: post.title, url: shareUrl }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Markdown, { content: post.content }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 border-t-4 border-foreground pt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl", children: "Precisa de ajuda com isto?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contacto", className: "mt-3 inline-flex bg-[var(--cyan-neo)] px-5 py-3 font-display text-sm uppercase brutal-border-thick brutal-shadow-sm", children: "Solicitar proposta" })
    ] }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: "Notícias relacionadas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-3", children: related.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog/$slug", params: {
        slug: item.slug
      }, className: "brutal-border-thick bg-background p-3 brutal-hover", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase text-muted-foreground", children: [
          item.category_name ?? "Blog",
          " · ",
          item.published_at?.slice(0, 10)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block font-display text-sm leading-tight hover:underline", children: item.title })
      ] }, item.id)) })
    ] })
  ] });
}
export {
  BlogPost as component
};
