import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { g as getSession, l as logout, a as BrutalButton, b as login, r as runSchedulerFn, s as setContactMessageStatusFn, d as deleteContactMessageFn, c as listCategoriesFn, e as listTagsFn, f as listMediaFn, h as listArticlesFn, u as uploadMediaFn, i as deleteMediaFn, j as listActivityFn, k as saveSettingsFn, m as createTokenFn, n as revokeTokenFn, o as generateDraftFn, p as getDashboard, q as listContactMessagesFn, t as saveArticleFn, v as getSettingsFn, w as listTokensFn, x as setArticleStatusFn, y as deleteArticleFn, z as saveCategoryFn, A as deleteCategoryFn, C as saveTagFn, D as deleteTagFn } from "./router-BdED3Q_g.mjs";



import "./index.mjs";

import { h as LogOut, i as LayoutDashboard, j as FileText, a as Mail, k as CalendarDays, l as Tags, m as Image, n as Activity, o as Settings, p as Plus, q as Trash2, r as ChevronLeft, s as Check, t as Send, u as Copy, K as KeyRound } from "../_libs/lucide-react.mjs";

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




const STATUS_LABEL = {
  draft: "Rascunho",
  review: "Em revisão",
  approved: "Aprovado",
  scheduled: "Agendado",
  published: "Publicado",
  archived: "Arquivado"
};
const STATUS_COLOR = {
  draft: "bg-secondary",
  review: "bg-[var(--cyan-neo)]",
  approved: "bg-[var(--green-neo)]",
  scheduled: "bg-[var(--cyan-neo)]",
  published: "bg-foreground text-background",
  archived: "bg-muted"
};
function Field({ label, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-wider text-muted-foreground", children: label }),
    children
  ] });
}
const inputClass = "brutal-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--cyan-neo)]";
function AdminPanel() {
  const [session, setSession] = reactExports.useState(null);
  const [section, setSection] = reactExports.useState("dashboard");
  const [editing, setEditing] = reactExports.useState(null);
  reactExports.useEffect(() => {
    getSession().then(setSession).catch(() => setSession({ authenticated: false, username: null }));
  }, []);
  if (!session) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-16 font-mono text-sm", children: "A carregar painel..." });
  }
  if (!session.authenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginScreen, { onSuccess: (username) => setSession({ authenticated: true, username }) });
  }
  const openEditor = (article) => {
    setEditing(article);
    setSection("editor");
  };
  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "articles", label: "Artigos", icon: FileText },
    { id: "messages", label: "Mensagens", icon: Mail },
    { id: "calendar", label: "Calendário", icon: CalendarDays },
    { id: "categories", label: "Categorias", icon: Tags },
    { id: "media", label: "Media", icon: Image },
    { id: "history", label: "Histórico", icon: Activity },
    { id: "settings", label: "Configurações", icon: Settings }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b-4 border-foreground bg-foreground text-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center bg-[var(--cyan-neo)] font-display text-foreground", children: "V" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg leading-none", children: "VATEK AI-CMS" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-background/60", children: "Painel de conteúdos · ambiente local" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 font-mono text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden sm:inline", children: [
          "admin: ",
          session.username
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: async () => {
              await logout();
              setSession({ authenticated: false, username: null });
            },
            className: "flex items-center gap-1 border-2 border-background px-2 py-1 hover:bg-[var(--cyan-neo)] hover:text-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14 }),
              " Sair"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-[1500px] flex-col gap-0 md:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-full shrink-0 border-b-4 border-foreground md:w-56 md:border-b-0 md:border-r-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex gap-1 overflow-x-auto p-2 md:flex-col", children: nav.map((item) => {
          const Icon = item.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => setSection(item.id),
              className: `flex items-center gap-2 whitespace-nowrap px-3 py-2 text-left font-display text-xs uppercase tracking-wide ${section === item.id ? "bg-[var(--cyan-neo)]" : "hover:bg-secondary"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 }),
                " ",
                item.label
              ]
            },
            item.id
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden border-t-2 border-foreground p-3 md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] leading-relaxed text-muted-foreground", children: [
          "Dados guardados no CMS (Cloudflare D1 + R2 em produção; ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "data/cms.db" }),
          " em desenvolvimento). Nada é enviado para o GitHub ou produção sem aprovação."
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-w-0 flex-1 p-4 md:p-6", children: [
        section === "dashboard" && /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, { onEdit: openEditor }),
        section === "articles" && /* @__PURE__ */ jsxRuntimeExports.jsx(ArticlesSection, { onEdit: openEditor }),
        section === "messages" && /* @__PURE__ */ jsxRuntimeExports.jsx(MessagesSection, {}),
        section === "editor" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          EditorSection,
          {
            article: editing,
            onBack: () => setSection("articles"),
            onSaved: () => {
              setSection("articles");
              setEditing(null);
            }
          }
        ),
        section === "calendar" && /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarSection, { onEdit: openEditor }),
        section === "categories" && /* @__PURE__ */ jsxRuntimeExports.jsx(CategoriesSection, {}),
        section === "media" && /* @__PURE__ */ jsxRuntimeExports.jsx(MediaSection, {}),
        section === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx(HistorySection, {}),
        section === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsSection, {})
      ] })
    ] })
  ] });
}
function LoginScreen({ onSuccess }) {
  const [username, setUsername] = reactExports.useState("admin");
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background p-4 grid-bg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
          const result = await login({ data: { username, password } });
          onSuccess(result.username);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Falha ao iniciar sessão.");
        } finally {
          setBusy(false);
        }
      },
      className: "w-full max-w-sm bg-background brutal-border-thick brutal-shadow p-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center bg-[var(--cyan-neo)] font-display text-lg", children: "V" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl leading-none", children: "VATEK AI-CMS" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Acesso administrativo" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Utilizador", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: username, onChange: (e) => setUsername(e.target.value), autoComplete: "username" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Palavra-passe", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: inputClass,
              type: "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              autoComplete: "current-password"
            }
          ) }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalButton, { variant: "cyan", disabled: busy, type: "submit", children: busy ? "A entrar..." : "Entrar no painel" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 font-mono text-[10px] leading-relaxed text-muted-foreground", children: [
          "Palavra-passe inicial em ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "data/admin-password.txt" }),
          " (apenas ambiente local)."
        ] })
      ]
    }
  ) });
}
function StatCard({ label, value, accent }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `brutal-border-thick p-4 ${accent ?? "bg-background"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-display text-3xl leading-none", children: value })
  ] });
}
function Dashboard({ onEdit }) {
  const [data, setData] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const load = () => getDashboard().then((d) => setData(d)).catch((e) => setError(e instanceof Error ? e.message : "Erro"));
  reactExports.useEffect(() => {
    load();
  }, []);
  if (error) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-destructive", children: error });
  if (!data) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm", children: "A carregar..." });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Visão geral do AI-CMS" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalButton, { variant: "cyan", onClick: () => onEdit(null), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
          " Novo artigo"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BrutalButton,
          {
            variant: "white",
            onClick: async () => {
              await runSchedulerFn();
              load();
            },
            children: "Correr agendador"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Artigos", value: data.stats.total }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Publicados", value: data.stats.published, accent: "bg-[var(--green-neo)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Rascunhos", value: data.stats.drafts }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Agendados", value: data.stats.scheduled, accent: "bg-[var(--cyan-neo)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Visualizações", value: data.stats.views }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Categorias", value: data.stats.categories }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Imagens", value: data.stats.media }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Próximos", value: data.upcoming.length })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 font-display text-lg", children: "Agendados" }),
        data.upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Nenhum artigo agendado." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: data.upcoming.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between gap-2 border-b border-secondary pb-2 last:border-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "truncate text-left text-sm hover:underline", onClick: () => onEdit(a), children: a.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono text-[10px]", children: a.scheduled_at?.slice(0, 16).replace("T", " ") })
        ] }, a.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 font-display text-lg", children: "Atividade recente" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: data.activity.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start justify-between gap-3 border-b border-secondary pb-2 text-xs last:border-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase text-muted-foreground", children: a.action }),
            " ",
            a.detail
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-mono text-[10px] text-muted-foreground", children: a.created_at.slice(0, 16) })
        ] }, a.id)) })
      ] })
    ] })
  ] });
}
function ArticlesSection({ onEdit }) {
  const [articles, setArticles] = reactExports.useState([]);
  const [status, setStatus] = reactExports.useState("all");
  const [q, setQ] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const load = () => listArticlesFn({ data: { status, q } }).then((rows) => setArticles(rows)).catch((e) => setError(e instanceof Error ? e.message : "Erro"));
  reactExports.useEffect(() => {
    load();
  }, [status]);
  const act = async (fn) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Artigos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Criar, editar e publicar conteúdos" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalButton, { variant: "cyan", onClick: () => onEdit(null), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
        " Novo artigo"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Filtrar estado", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputClass, value: status, onChange: (e) => setStatus(e.target.value), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Todos" }),
        Object.keys(STATUS_LABEL).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: STATUS_LABEL[s] }, s))
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Pesquisar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: q, onChange: (e) => setQ(e.target.value), onKeyDown: (e) => e.key === "Enter" && load() }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalButton, { variant: "white", onClick: load, children: "Aplicar" })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto brutal-border-thick", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[720px] text-left text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b-2 border-foreground bg-secondary font-mono text-[10px] uppercase", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Título" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Categoria" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Estado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Atualizado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Ações" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        articles.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-secondary last:border-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "max-w-[320px] p-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "truncate text-left font-medium hover:underline", onClick: () => onEdit(a), children: a.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate font-mono text-[10px] text-muted-foreground", children: [
              "/",
              a.slug
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 text-xs", children: a.category_name ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-block px-2 py-0.5 font-mono text-[10px] uppercase ${STATUS_COLOR[a.status]}`, children: STATUS_LABEL[a.status] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 font-mono text-[10px]", children: a.updated_at.slice(0, 16) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-secondary", onClick: () => onEdit(a), children: "Editar" }),
            a.status !== "published" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                disabled: busy,
                className: "border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-[var(--green-neo)]",
                onClick: () => act(() => setArticleStatusFn({ data: { id: a.id, status: "approved" } })),
                children: "Aprovar"
              }
            ),
            a.status !== "published" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                disabled: busy,
                className: "border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-[var(--cyan-neo)]",
                onClick: () => act(() => setArticleStatusFn({ data: { id: a.id, status: "published" } })),
                children: "Publicar"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                disabled: busy,
                className: "border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-destructive hover:text-destructive-foreground",
                onClick: () => {
                  if (confirm(`Apagar "${a.title}"?`)) act(() => deleteArticleFn({ data: { id: a.id } }));
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
              }
            )
          ] }) })
        ] }, a.id)),
        articles.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "p-6 text-center font-mono text-xs text-muted-foreground", children: "Nenhum artigo encontrado." }) })
      ] })
    ] }) })
  ] });
}
function EditorSection({
  article,
  onBack,
  onSaved
}) {
  const [categories, setCategories] = reactExports.useState([]);
  const [tags, setTags] = reactExports.useState([]);
  const [media, setMedia] = reactExports.useState([]);
  const [error, setError] = reactExports.useState("");
  const [saved, setSaved] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [currentId, setCurrentId] = reactExports.useState(article?.id ?? null);
  const [form, setForm] = reactExports.useState({
    title: article?.title ?? "",
    slug: article?.slug ?? "",
    excerpt: article?.excerpt ?? "",
    content: article?.content ?? "",
    coverImage: article?.cover_image ?? "",
    categoryId: article?.category_id ?? 0,
    status: article?.status ?? "draft",
    seoTitle: article?.seo_title ?? "",
    seoDescription: article?.seo_description ?? "",
    keywords: article?.keywords ?? "",
    canonical: article?.canonical ?? "",
    scheduledAt: article?.scheduled_at ? article.scheduled_at.slice(0, 16) : "",
    tagIds: []
  });
  reactExports.useEffect(() => {
    listCategoriesFn().then((c) => setCategories(c)).catch(() => {
    });
    listTagsFn().then((t) => {
      const list = t;
      setTags(list);
      if (article?.tags) {
        const names = article.tags.split(",").map((s) => s.trim());
        setForm((f) => ({ ...f, tagIds: list.filter((x) => names.includes(x.name)).map((x) => x.id) }));
      }
    }).catch(() => {
    });
    listMediaFn().then((m) => setMedia(m)).catch(() => {
    });
  }, []);
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const save = async (statusOverride) => {
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const result = await saveArticleFn({
        data: {
          id: currentId ?? void 0,
          title: form.title,
          slug: form.slug || void 0,
          excerpt: form.excerpt,
          content: form.content,
          coverImage: form.coverImage || null,
          categoryId: form.categoryId || null,
          status: statusOverride ?? form.status,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          keywords: form.keywords,
          canonical: form.canonical,
          scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : null,
          tagIds: form.tagIds
        }
      });
      setCurrentId(result.id);
      setForm((f) => ({ ...f, slug: result.slug, status: result.status }));
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao guardar");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onBack, className: "brutal-border p-1 hover:bg-secondary", "aria-label": "Voltar", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl", children: article ? "Editar artigo" : "Novo artigo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: article ? `ID ${article.id} · /${article.slug}` : "Artigo novo" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalButton, { variant: "white", disabled: busy, onClick: () => save("draft"), children: "Guardar rascunho" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalButton, { variant: "green", disabled: busy, onClick: () => save("approved"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16 }),
          " Aprovar"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(BrutalButton, { variant: "cyan", disabled: busy, onClick: () => save("published"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 }),
          " Publicar"
        ] })
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
    saved && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[var(--green-neo)]", children: "Guardado com sucesso." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[1fr_320px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Título", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: form.title, onChange: (e) => set("title", e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Slug (URL)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: form.slug, onChange: (e) => set("slug", e.target.value), placeholder: "gerado do título" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Resumo / excerpt", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: inputClass, rows: 2, value: form.excerpt, onChange: (e) => set("excerpt", e.target.value) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Conteúdo (Markdown)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: `${inputClass} font-mono`, rows: 18, value: form.content, onChange: (e) => set("content", e.target.value) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 font-display text-sm uppercase", children: "Publicação" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Estado", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: inputClass, value: form.status, onChange: (e) => set("status", e.target.value), children: Object.keys(STATUS_LABEL).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: STATUS_LABEL[s] }, s)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Agendar para", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, type: "datetime-local", value: form.scheduledAt, onChange: (e) => set("scheduledAt", e.target.value) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Categoria", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputClass, value: form.categoryId, onChange: (e) => set("categoryId", Number(e.target.value)), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 0, children: "Sem categoria" }),
              categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.name }, c.id))
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Etiquetas", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-h-28 flex-wrap gap-1 overflow-y-auto", children: [
              tags.map((t) => {
                const active = form.tagIds.includes(t.id);
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => set("tagIds", active ? form.tagIds.filter((id) => id !== t.id) : [...form.tagIds, t.id]),
                    className: `border px-2 py-1 font-mono text-[10px] ${active ? "bg-[var(--cyan-neo)]" : "bg-background"}`,
                    children: t.name
                  },
                  t.id
                );
              }),
              tags.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "Sem etiquetas." })
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 font-display text-sm uppercase", children: "SEO" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "SEO title", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: form.seoTitle, onChange: (e) => set("seoTitle", e.target.value) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Meta description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: inputClass, rows: 2, value: form.seoDescription, onChange: (e) => set("seoDescription", e.target.value) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Palavras-chave", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: form.keywords, onChange: (e) => set("keywords", e.target.value) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Canonical", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: form.canonical, onChange: (e) => set("canonical", e.target.value) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 font-display text-sm uppercase", children: "Imagem de capa" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputClass, value: form.coverImage, onChange: (e) => set("coverImage", e.target.value), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Sem imagem" }),
              media.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: `/media/${m.filename}`, children: m.original_name }, m.id))
            ] }),
            form.coverImage && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: form.coverImage, alt: "", className: "brutal-border h-24 w-full object-cover" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function CalendarSection({ onEdit }) {
  const [articles, setArticles] = reactExports.useState([]);
  reactExports.useEffect(() => {
    listArticlesFn({ data: {} }).then((rows) => setArticles(rows)).catch(() => {
    });
  }, []);
  const grouped = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const a of articles) {
      const date = (a.status === "scheduled" ? a.scheduled_at : a.published_at) ?? a.updated_at;
      const day = date.slice(0, 10);
      map.set(day, [...map.get(day) ?? [], a]);
    }
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [articles]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Calendário editorial" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Agendamentos e publicações por dia" })
    ] }),
    grouped.map(([day, items]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs", children: day }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: items.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between gap-2 border-b border-secondary px-3 py-2 text-sm last:border-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "truncate text-left hover:underline", onClick: () => onEdit(a), children: a.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 px-2 py-0.5 font-mono text-[10px] uppercase ${STATUS_COLOR[a.status]}`, children: STATUS_LABEL[a.status] })
      ] }, a.id)) })
    ] }, day)),
    grouped.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Sem conteúdos." })
  ] });
}
function CategoriesSection() {
  const [categories, setCategories] = reactExports.useState([]);
  const [tags, setTags] = reactExports.useState([]);
  const [name, setName] = reactExports.useState("");
  const [tagName, setTagName] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const load = () => {
    listCategoriesFn().then((c) => setCategories(c)).catch(() => {
    });
    listTagsFn().then((t) => setTags(t)).catch(() => {
    });
  };
  reactExports.useEffect(() => {
    load();
  }, []);
  const run = async (fn) => {
    setError("");
    try {
      await fn();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Categorias e etiquetas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Organização do conteúdo" })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 font-display text-lg", children: "Categorias" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, placeholder: "Nova categoria", value: name, onChange: (e) => setName(e.target.value) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BrutalButton,
            {
              variant: "cyan",
              onClick: () => {
                if (!name.trim()) return;
                run(() => saveCategoryFn({ data: { name } })).then(() => setName(""));
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-1", children: categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between border-b border-secondary py-1 text-sm last:border-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            c.name,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
              "/",
              c.slug
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hover:text-destructive", onClick: () => run(() => deleteCategoryFn({ data: { id: c.id } })), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 }) })
        ] }, c.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 font-display text-lg", children: "Etiquetas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, placeholder: "Nova etiqueta", value: tagName, onChange: (e) => setTagName(e.target.value) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BrutalButton,
            {
              variant: "green",
              onClick: () => {
                if (!tagName.trim()) return;
                run(() => saveTagFn({ data: { name: tagName } })).then(() => setTagName(""));
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 border border-foreground px-2 py-1 font-mono text-[10px]", children: [
          t.name,
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hover:text-destructive", onClick: () => run(() => deleteTagFn({ data: { id: t.id } })), children: "×" })
        ] }, t.id)) })
      ] })
    ] })
  ] });
}
function MediaSection() {
  const [media, setMedia] = reactExports.useState([]);
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const load = () => listMediaFn().then((m) => setMedia(m)).catch(() => {
  });
  reactExports.useEffect(() => {
    load();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Media" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Imagens do CMS · máximo 5 MB" })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          setBusy(true);
          setError("");
          try {
            await uploadMediaFn({ data });
            form.reset();
            load();
          } catch (err) {
            setError(err instanceof Error ? err.message : "Erro no upload");
          } finally {
            setBusy(false);
          }
        },
        className: "flex flex-wrap items-end gap-2 brutal-border-thick p-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Ficheiro", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, type: "file", name: "file", accept: "image/*", required: true }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Texto alternativo", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, name: "alt", placeholder: "Descrição da imagem" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BrutalButton, { variant: "cyan", type: "submit", disabled: busy, children: busy ? "A enviar..." : "Carregar" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-4", children: media.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "brutal-border-thick p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `/media/${m.filename}`, alt: m.alt, className: "h-28 w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("figcaption", { className: "mt-1 truncate font-mono text-[10px]", children: m.original_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            className: "font-mono text-[10px] underline",
            onClick: () => navigator.clipboard?.writeText(`/media/${m.filename}`),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 12, className: "inline" }),
              " URL"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "hover:text-destructive",
            onClick: async () => {
              await deleteMediaFn({ data: { id: m.id } });
              load();
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
          }
        )
      ] })
    ] }, m.id)) })
  ] });
}
function HistorySection() {
  const [rows, setRows] = reactExports.useState([]);
  reactExports.useEffect(() => {
    listActivityFn().then((r) => setRows(r)).catch(() => {
    });
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Histórico" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Registo de atividades do CMS" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto brutal-border-thick", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[560px] text-left text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b-2 border-foreground bg-secondary font-mono text-[10px] uppercase", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Data" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Ação" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Detalhe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-2", children: "Autor" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-secondary last:border-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 font-mono text-[10px]", children: r.created_at.slice(0, 16) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 font-mono text-[10px] uppercase", children: r.action }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 text-xs", children: r.detail }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-2 text-xs", children: r.actor })
      ] }, r.id)) })
    ] }) })
  ] });
}
function MessagesSection() {
  const [rows, setRows] = reactExports.useState([]);
  const [filter, setFilter] = reactExports.useState("all");
  const [error, setError] = reactExports.useState("");
  const load = () => listContactMessagesFn().then((r) => setRows(r)).catch((e) => setError(e instanceof Error ? e.message : "Erro"));
  reactExports.useEffect(() => {
    load();
  }, []);
  const shown = filter === "all" ? rows : rows.filter((r) => r.status === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Mensagens" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Formulário de contacto do website" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Filtrar estado", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputClass, value: filter, onChange: (e) => setFilter(e.target.value), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Todas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "new", children: "Novas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "read", children: "Lidas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "replied", children: "Respondidas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "archived", children: "Arquivadas" })
      ] }) })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      shown.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "brutal-border-thick p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg leading-none", children: m.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-muted-foreground", children: [
              m.email,
              " ",
              m.phone && `· ${m.phone}`,
              " ",
              m.company && `· ${m.company}`
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "border border-foreground px-2 py-0.5 font-mono text-[10px] uppercase", children: m.service || "Contacto" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 font-mono text-[10px] uppercase ${m.status === "new" ? "bg-[var(--cyan-neo)]" : "bg-secondary"}`, children: m.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `px-2 py-0.5 font-mono text-[10px] uppercase ${m.delivered_at ? "bg-[var(--green-neo)]" : "bg-destructive text-destructive-foreground"}`,
                title: m.delivery_error ?? "",
                children: m.delivered_at ? "email enviado" : "email pendente"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 whitespace-pre-wrap text-sm", children: m.message }),
        m.delivery_error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[10px] text-destructive", children: m.delivery_error }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${m.email}`, className: "border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-[var(--green-neo)]", children: "Responder por email" }),
          ["read", "replied", "archived"].map((status) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-secondary",
              onClick: async () => {
                await setContactMessageStatusFn({ data: { id: m.id, status } });
                load();
              },
              children: status === "read" ? "Marcar lida" : status === "replied" ? "Respondida" : "Arquivar"
            },
            status
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "ml-auto border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-destructive hover:text-destructive-foreground",
              onClick: async () => {
                if (!confirm("Apagar esta mensagem?")) return;
                await deleteContactMessageFn({ data: { id: m.id } });
                load();
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: m.created_at.slice(0, 16) })
        ] })
      ] }, m.id)),
      shown.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Sem mensagens." })
    ] })
  ] });
}
function SettingsSection() {
  const [settings, setSettings] = reactExports.useState({});
  const [tokens, setTokens] = reactExports.useState([]);
  const [tokenName, setTokenName] = reactExports.useState("OpenBot");
  const [newToken, setNewToken] = reactExports.useState("");
  const [topic, setTopic] = reactExports.useState("");
  const [saved, setSaved] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const load = () => {
    getSettingsFn().then((s) => setSettings(s)).catch(() => {
    });
    listTokensFn().then((t) => setTokens(t)).catch(() => {
    });
  };
  reactExports.useEffect(() => {
    load();
  }, []);
  const set = (key, value) => setSettings((s) => ({ ...s, [key]: value }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl", children: "Configurações" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: "Agente, aprovação e API" })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-destructive", children: error }),
    saved && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[var(--green-neo)]", children: "Configurações guardadas." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 font-display text-lg", children: "Agente OpenBot" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Tom de voz", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: inputClass, rows: 2, value: settings.agent_tone ?? "", onChange: (e) => set("agent_tone", e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Palavras-chave base", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: settings.agent_keywords ?? "", onChange: (e) => set("agent_keywords", e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Regras do agente", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: inputClass, rows: 4, value: settings.agent_rules ?? "", onChange: (e) => set("agent_rules", e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Modo de aprovação", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inputClass, value: settings.approval_mode ?? "manual", onChange: (e) => set("approval_mode", e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "manual", children: "Manual (aprovar no painel)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "auto", children: "Automático (o agente publica)" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BrutalButton,
            {
              variant: "cyan",
              onClick: async () => {
                setSaved(false);
                await saveSettingsFn({ data: settings });
                setSaved(true);
              },
              children: "Guardar configurações"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-3 flex items-center gap-2 font-display text-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { size: 16 }),
            " Tokens da API"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, value: tokenName, onChange: (e) => setTokenName(e.target.value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              BrutalButton,
              {
                variant: "green",
                onClick: async () => {
                  const r = await createTokenFn({ data: { name: tokenName } });
                  setNewToken(r.token);
                  load();
                },
                children: "Criar"
              }
            )
          ] }),
          newToken && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 break-all border-2 border-foreground bg-[var(--cyan-neo)] p-2 font-mono text-[10px]", children: [
            newToken,
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/70", children: "Guarde agora: não volta a ser mostrado." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-1", children: tokens.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between border-b border-secondary py-1 text-xs last:border-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              t.name,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: t.created_at.slice(0, 10) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hover:text-destructive", onClick: async () => {
              await revokeTokenFn({ data: { id: t.id } });
              load();
            }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 }) })
          ] }, t.id)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 font-display text-lg", children: "Gerar rascunho" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 font-mono text-[10px] text-muted-foreground", children: "Cria um esqueleto de artigo a partir de um tema. O agente completa o conteúdo." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputClass, placeholder: "Ex: backups para PMEs", value: topic, onChange: (e) => setTopic(e.target.value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              BrutalButton,
              {
                variant: "white",
                onClick: async () => {
                  if (!topic.trim()) return;
                  await generateDraftFn({ data: { topic } });
                  setTopic("");
                  setSaved(true);
                },
                children: "Gerar"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brutal-border-thick p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 font-display text-lg", children: "API do agente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] leading-relaxed text-muted-foreground", children: [
            "Endpoint local: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "POST /api/agent" }),
            " com ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "Authorization: Bearer <token>" }),
            ".",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "Ações: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "create" }),
            ", ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "publish" }),
            ", ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "schedule" }),
            ", ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "run-scheduler" }),
            ".",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "GET /api/agent" }),
            " devolve configurações e listas."
          ] })
        ] })
      ] })
    ] })
  ] });
}
const SplitComponent = AdminPanel;
export {
  SplitComponent as component
};
