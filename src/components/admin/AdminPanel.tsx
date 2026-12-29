import { useEffect, useMemo, useState } from "react";
import {
  createTokenFn,
  deleteArticleFn,
  deleteCategoryFn,
  deleteMediaFn,
  deleteTagFn,
  generateDraftFn,
  getDashboard,
  getSession,
  getSettingsFn,
  listActivityFn,
  listArticlesFn,
  listCategoriesFn,
  listContactMessagesFn,
  listMediaFn,
  listTagsFn,
  listTokensFn,
  login,
  logout,
  revokeTokenFn,
  runSchedulerFn,
  saveArticleFn,
  saveCategoryFn,
  saveSettingsFn,
  saveTagFn,
  setArticleStatusFn,
  setContactMessageStatusFn,
  uploadMediaFn,
  deleteContactMessageFn,
} from "@/cms/functions";
import type { ArticleRow, ArticleStatus, Stats } from "@/server/cms/articles";
import type { Category, Tag } from "@/server/cms/taxonomy";
import type { MediaRow } from "@/server/cms/media";
import type { ApiTokenRow } from "@/server/cms/tokens";
import { BrutalButton } from "@/components/BrutalButton";
import {
  Activity,
  CalendarDays,
  Check,
  ChevronLeft,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Plus,
  Send,
  Settings,
  Tags,
  Trash2,
  KeyRound,
  Copy,
  Mail,
} from "lucide-react";

type Section = "dashboard" | "articles" | "editor" | "calendar" | "categories" | "media" | "history" | "settings" | "messages";

const STATUS_LABEL: Record<ArticleStatus, string> = {
  draft: "Rascunho",
  review: "Em revisão",
  approved: "Aprovado",
  scheduled: "Agendado",
  published: "Publicado",
  archived: "Arquivado",
};

const STATUS_COLOR: Record<ArticleStatus, string> = {
  draft: "bg-secondary",
  review: "bg-[var(--cyan-neo)]",
  approved: "bg-[var(--green-neo)]",
  scheduled: "bg-[var(--cyan-neo)]",
  published: "bg-foreground text-background",
  archived: "bg-muted",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "brutal-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--cyan-neo)]";

export function AdminPanel() {
  const [session, setSession] = useState<{ authenticated: boolean; username: string | null } | null>(null);
  const [section, setSection] = useState<Section>("dashboard");
  const [editing, setEditing] = useState<ArticleRow | null>(null);

  useEffect(() => {
    getSession().then(setSession).catch(() => setSession({ authenticated: false, username: null }));
  }, []);

  if (!session) {
    return <div className="p-16 font-mono text-sm">A carregar painel...</div>;
  }
  if (!session.authenticated) {
    return <LoginScreen onSuccess={(username) => setSession({ authenticated: true, username })} />;
  }

  const openEditor = (article: ArticleRow | null) => {
    setEditing(article);
    setSection("editor");
  };

  const nav: Array<{ id: Section; label: string; icon: typeof LayoutDashboard }> = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "articles", label: "Artigos", icon: FileText },
    { id: "messages", label: "Mensagens", icon: Mail },
    { id: "calendar", label: "Calendário", icon: CalendarDays },
    { id: "categories", label: "Categorias", icon: Tags },
    { id: "media", label: "Media", icon: ImageIcon },
    { id: "history", label: "Histórico", icon: Activity },
    { id: "settings", label: "Configurações", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-foreground bg-foreground text-background">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center bg-[var(--cyan-neo)] font-display text-foreground">
              V
            </div>
            <div>
              <p className="font-display text-lg leading-none">VATEK AI-CMS</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-background/60">
                Painel de conteúdos · ambiente local
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="hidden sm:inline">admin: {session.username}</span>
            <button
              onClick={async () => {
                await logout();
                setSession({ authenticated: false, username: null });
              }}
              className="flex items-center gap-1 border-2 border-background px-2 py-1 hover:bg-[var(--cyan-neo)] hover:text-foreground"
            >
              <LogOut size={14} /> Sair
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px] flex-col gap-0 md:flex-row">
        <aside className="w-full shrink-0 border-b-4 border-foreground md:w-56 md:border-b-0 md:border-r-4">
          <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  className={`flex items-center gap-2 whitespace-nowrap px-3 py-2 text-left font-display text-xs uppercase tracking-wide ${
                    section === item.id ? "bg-[var(--cyan-neo)]" : "hover:bg-secondary"
                  }`}
                >
                  <Icon size={15} /> {item.label}
                </button>
              );
            })}
          </nav>
          <div className="hidden border-t-2 border-foreground p-3 md:block">
            <p className="font-mono text-[10px] leading-relaxed text-muted-foreground">
              Dados guardados no CMS (Cloudflare D1 + R2 em produção; <code>data/cms.db</code> em
              desenvolvimento). Nada é enviado para o GitHub ou produção sem aprovação.
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 md:p-6">
          {section === "dashboard" && <Dashboard onEdit={openEditor} />}
          {section === "articles" && <ArticlesSection onEdit={openEditor} />}
          {section === "messages" && <MessagesSection />}
          {section === "editor" && (
            <EditorSection
              article={editing}
              onBack={() => setSection("articles")}
              onSaved={() => {
                setSection("articles");
                setEditing(null);
              }}
            />
          )}
          {section === "calendar" && <CalendarSection onEdit={openEditor} />}
          {section === "categories" && <CategoriesSection />}
          {section === "media" && <MediaSection />}
          {section === "history" && <HistorySection />}
          {section === "settings" && <SettingsSection />}
        </main>
      </div>
    </div>
  );
}

function LoginScreen({ onSuccess }: { onSuccess: (username: string) => void }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 grid-bg">
      <form
        onSubmit={async (e) => {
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
        }}
        className="w-full max-w-sm bg-background brutal-border-thick brutal-shadow p-6"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-[var(--cyan-neo)] font-display text-lg">
            V
          </div>
          <div>
            <h1 className="font-display text-xl leading-none">VATEK AI-CMS</h1>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Acesso administrativo</p>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Field label="Utilizador">
            <input className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
          </Field>
          <Field label="Palavra-passe">
            <input
              className={inputClass}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </Field>
          {error && <p className="font-mono text-xs text-destructive">{error}</p>}
          <BrutalButton variant="cyan" disabled={busy} type="submit">
            {busy ? "A entrar..." : "Entrar no painel"}
          </BrutalButton>
        </div>
        <p className="mt-4 font-mono text-[10px] leading-relaxed text-muted-foreground">
          Palavra-passe inicial em <code>data/admin-password.txt</code> (apenas ambiente local).
        </p>
      </form>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: number | string; accent?: string }) {
  return (
    <div className={`brutal-border-thick p-4 ${accent ?? "bg-background"}`}>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-3xl leading-none">{value}</p>
    </div>
  );
}

function Dashboard({ onEdit }: { onEdit: (a: ArticleRow | null) => void }) {
  const [data, setData] = useState<{ stats: Stats; activity: any[]; upcoming: ArticleRow[] } | null>(null);
  const [error, setError] = useState("");

  const load = () =>
    getDashboard()
      .then((d) => setData(d as any))
      .catch((e) => setError(e instanceof Error ? e.message : "Erro"));

  useEffect(() => {
    load();
  }, []);

  if (error) return <p className="font-mono text-sm text-destructive">{error}</p>;
  if (!data) return <p className="font-mono text-sm">A carregar...</p>;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Dashboard</h1>
          <p className="font-mono text-xs text-muted-foreground">Visão geral do AI-CMS</p>
        </div>
        <div className="flex gap-2">
          <BrutalButton variant="cyan" onClick={() => onEdit(null)}>
            <Plus size={16} /> Novo artigo
          </BrutalButton>
          <BrutalButton
            variant="white"
            onClick={async () => {
              await runSchedulerFn();
              load();
            }}
          >
            Correr agendador
          </BrutalButton>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Artigos" value={data.stats.total} />
        <StatCard label="Publicados" value={data.stats.published} accent="bg-[var(--green-neo)]" />
        <StatCard label="Rascunhos" value={data.stats.drafts} />
        <StatCard label="Agendados" value={data.stats.scheduled} accent="bg-[var(--cyan-neo)]" />
        <StatCard label="Visualizações" value={data.stats.views} />
        <StatCard label="Categorias" value={data.stats.categories} />
        <StatCard label="Imagens" value={data.stats.media} />
        <StatCard label="Próximos" value={data.upcoming.length} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="brutal-border-thick p-4">
          <h2 className="mb-3 font-display text-lg">Agendados</h2>
          {data.upcoming.length === 0 ? (
            <p className="font-mono text-xs text-muted-foreground">Nenhum artigo agendado.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {data.upcoming.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-2 border-b border-secondary pb-2 last:border-0">
                  <button className="truncate text-left text-sm hover:underline" onClick={() => onEdit(a)}>
                    {a.title}
                  </button>
                  <span className="shrink-0 font-mono text-[10px]">{a.scheduled_at?.slice(0, 16).replace("T", " ")}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="brutal-border-thick p-4">
          <h2 className="mb-3 font-display text-lg">Atividade recente</h2>
          <ul className="flex flex-col gap-2">
            {data.activity.map((a) => (
              <li key={a.id} className="flex items-start justify-between gap-3 border-b border-secondary pb-2 text-xs last:border-0">
                <span>
                  <span className="font-mono text-[10px] uppercase text-muted-foreground">{a.action}</span>{" "}
                  {a.detail}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{a.created_at.slice(0, 16)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ArticlesSection({ onEdit }: { onEdit: (a: ArticleRow | null) => void }) {
  const [articles, setArticles] = useState<ArticleRow[]>([]);
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    listArticlesFn({ data: { status, q } })
      .then((rows) => setArticles(rows as ArticleRow[]))
      .catch((e) => setError(e instanceof Error ? e.message : "Erro"));

  useEffect(() => {
    load();
  }, [status]);

  const act = async (fn: () => Promise<unknown>) => {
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

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Artigos</h1>
          <p className="font-mono text-xs text-muted-foreground">Criar, editar e publicar conteúdos</p>
        </div>
        <BrutalButton variant="cyan" onClick={() => onEdit(null)}>
          <Plus size={16} /> Novo artigo
        </BrutalButton>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <Field label="Filtrar estado">
          <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Todos</option>
            {(Object.keys(STATUS_LABEL) as ArticleStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Pesquisar">
          <input className={inputClass} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} />
        </Field>
        <BrutalButton variant="white" onClick={load}>
          Aplicar
        </BrutalButton>
      </div>

      {error && <p className="font-mono text-xs text-destructive">{error}</p>}

      <div className="overflow-x-auto brutal-border-thick">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b-2 border-foreground bg-secondary font-mono text-[10px] uppercase">
            <tr>
              <th className="p-2">Título</th>
              <th className="p-2">Categoria</th>
              <th className="p-2">Estado</th>
              <th className="p-2">Atualizado</th>
              <th className="p-2">Ações</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((a) => (
              <tr key={a.id} className="border-b border-secondary last:border-0">
                <td className="max-w-[320px] p-2">
                  <button className="truncate text-left font-medium hover:underline" onClick={() => onEdit(a)}>
                    {a.title}
                  </button>
                  <div className="truncate font-mono text-[10px] text-muted-foreground">/{a.slug}</div>
                </td>
                <td className="p-2 text-xs">{a.category_name ?? "—"}</td>
                <td className="p-2">
                  <span className={`inline-block px-2 py-0.5 font-mono text-[10px] uppercase ${STATUS_COLOR[a.status]}`}>
                    {STATUS_LABEL[a.status]}
                  </span>
                </td>
                <td className="p-2 font-mono text-[10px]">{a.updated_at.slice(0, 16)}</td>
                <td className="p-2">
                  <div className="flex flex-wrap gap-1">
                    <button className="border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-secondary" onClick={() => onEdit(a)}>
                      Editar
                    </button>
                    {a.status !== "published" && (
                      <button
                        disabled={busy}
                        className="border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-[var(--green-neo)]"
                        onClick={() => act(() => setArticleStatusFn({ data: { id: a.id, status: "approved" } }))}
                      >
                        Aprovar
                      </button>
                    )}
                    {a.status !== "published" && (
                      <button
                        disabled={busy}
                        className="border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-[var(--cyan-neo)]"
                        onClick={() => act(() => setArticleStatusFn({ data: { id: a.id, status: "published" } }))}
                      >
                        Publicar
                      </button>
                    )}
                    <button
                      disabled={busy}
                      className="border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => {
                        if (confirm(`Apagar "${a.title}"?`)) act(() => deleteArticleFn({ data: { id: a.id } }));
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {articles.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center font-mono text-xs text-muted-foreground">
                  Nenhum artigo encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EditorSection({
  article,
  onBack,
  onSaved,
}: {
  article: ArticleRow | null;
  onBack: () => void;
  onSaved: () => void;
}) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(article?.id ?? null);

  const [form, setForm] = useState({
    title: article?.title ?? "",
    slug: article?.slug ?? "",
    excerpt: article?.excerpt ?? "",
    content: article?.content ?? "",
    coverImage: article?.cover_image ?? "",
    categoryId: article?.category_id ?? 0,
    status: (article?.status ?? "draft") as ArticleStatus,
    seoTitle: article?.seo_title ?? "",
    seoDescription: article?.seo_description ?? "",
    keywords: article?.keywords ?? "",
    canonical: article?.canonical ?? "",
    scheduledAt: article?.scheduled_at ? article.scheduled_at.slice(0, 16) : "",
    tagIds: [] as number[],
  });

  useEffect(() => {
    listCategoriesFn().then((c) => setCategories(c as Category[])).catch(() => {});
    listTagsFn()
      .then((t) => {
        const list = t as Tag[];
        setTags(list);
        if (article?.tags) {
          const names = article.tags.split(",").map((s) => s.trim());
          setForm((f) => ({ ...f, tagIds: list.filter((x) => names.includes(x.name)).map((x) => x.id) }));
        }
      })
      .catch(() => {});
    listMediaFn().then((m) => setMedia(m as MediaRow[])).catch(() => {});
  }, []);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const save = async (statusOverride?: ArticleStatus) => {
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const result = await saveArticleFn({
        data: {
          id: currentId ?? undefined,
          title: form.title,
          slug: form.slug || undefined,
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
          tagIds: form.tagIds,
        },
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

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="brutal-border p-1 hover:bg-secondary" aria-label="Voltar">
            <ChevronLeft size={16} />
          </button>
          <div>
            <h1 className="font-display text-2xl">{article ? "Editar artigo" : "Novo artigo"}</h1>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {article ? `ID ${article.id} · /${article.slug}` : "Artigo novo"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <BrutalButton variant="white" disabled={busy} onClick={() => save("draft")}>
            Guardar rascunho
          </BrutalButton>
          <BrutalButton variant="green" disabled={busy} onClick={() => save("approved")}>
            <Check size={16} /> Aprovar
          </BrutalButton>
          <BrutalButton variant="cyan" disabled={busy} onClick={() => save("published")}>
            <Send size={16} /> Publicar
          </BrutalButton>
        </div>
      </div>

      {error && <p className="font-mono text-xs text-destructive">{error}</p>}
      {saved && <p className="font-mono text-xs text-[var(--green-neo)]">Guardado com sucesso.</p>}

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-3">
          <Field label="Título">
            <input className={inputClass} value={form.title} onChange={(e) => set("title", e.target.value)} />
          </Field>
          <Field label="Slug (URL)">
            <input className={inputClass} value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="gerado do título" />
          </Field>
          <Field label="Resumo / excerpt">
            <textarea className={inputClass} rows={2} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
          </Field>
          <Field label="Conteúdo (Markdown)">
            <textarea className={`${inputClass} font-mono`} rows={18} value={form.content} onChange={(e) => set("content", e.target.value)} />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <div className="brutal-border-thick p-3">
            <h2 className="mb-2 font-display text-sm uppercase">Publicação</h2>
            <div className="flex flex-col gap-2">
              <Field label="Estado">
                <select className={inputClass} value={form.status} onChange={(e) => set("status", e.target.value as ArticleStatus)}>
                  {(Object.keys(STATUS_LABEL) as ArticleStatus[]).map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Agendar para">
                <input className={inputClass} type="datetime-local" value={form.scheduledAt} onChange={(e) => set("scheduledAt", e.target.value)} />
              </Field>
              <Field label="Categoria">
                <select className={inputClass} value={form.categoryId} onChange={(e) => set("categoryId", Number(e.target.value))}>
                  <option value={0}>Sem categoria</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Etiquetas">
                <div className="flex max-h-28 flex-wrap gap-1 overflow-y-auto">
                  {tags.map((t) => {
                    const active = form.tagIds.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          set("tagIds", active ? form.tagIds.filter((id) => id !== t.id) : [...form.tagIds, t.id])
                        }
                        className={`border px-2 py-1 font-mono text-[10px] ${active ? "bg-[var(--cyan-neo)]" : "bg-background"}`}
                      >
                        {t.name}
                      </button>
                    );
                  })}
                  {tags.length === 0 && <span className="font-mono text-[10px] text-muted-foreground">Sem etiquetas.</span>}
                </div>
              </Field>
            </div>
          </div>

          <div className="brutal-border-thick p-3">
            <h2 className="mb-2 font-display text-sm uppercase">SEO</h2>
            <div className="flex flex-col gap-2">
              <Field label="SEO title">
                <input className={inputClass} value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
              </Field>
              <Field label="Meta description">
                <textarea className={inputClass} rows={2} value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
              </Field>
              <Field label="Palavras-chave">
                <input className={inputClass} value={form.keywords} onChange={(e) => set("keywords", e.target.value)} />
              </Field>
              <Field label="Canonical">
                <input className={inputClass} value={form.canonical} onChange={(e) => set("canonical", e.target.value)} />
              </Field>
            </div>
          </div>

          <div className="brutal-border-thick p-3">
            <h2 className="mb-2 font-display text-sm uppercase">Imagem de capa</h2>
            <div className="flex flex-col gap-2">
              <select className={inputClass} value={form.coverImage} onChange={(e) => set("coverImage", e.target.value)}>
                <option value="">Sem imagem</option>
                {media.map((m) => (
                  <option key={m.id} value={`/media/${m.filename}`}>
                    {m.original_name}
                  </option>
                ))}
              </select>
              {form.coverImage && <img src={form.coverImage} alt="" className="brutal-border h-24 w-full object-cover" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarSection({ onEdit }: { onEdit: (a: ArticleRow | null) => void }) {
  const [articles, setArticles] = useState<ArticleRow[]>([]);

  useEffect(() => {
    listArticlesFn({ data: {} }).then((rows) => setArticles(rows as ArticleRow[])).catch(() => {});
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, ArticleRow[]>();
    for (const a of articles) {
      const date = (a.status === "scheduled" ? a.scheduled_at : a.published_at) ?? a.updated_at;
      const day = date.slice(0, 10);
      map.set(day, [...(map.get(day) ?? []), a]);
    }
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [articles]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-3xl">Calendário editorial</h1>
        <p className="font-mono text-xs text-muted-foreground">Agendamentos e publicações por dia</p>
      </div>
      {grouped.map(([day, items]) => (
        <div key={day} className="brutal-border-thick">
          <div className="border-b-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs">{day}</div>
          <ul>
            {items.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-2 border-b border-secondary px-3 py-2 text-sm last:border-0">
                <button className="truncate text-left hover:underline" onClick={() => onEdit(a)}>
                  {a.title}
                </button>
                <span className={`shrink-0 px-2 py-0.5 font-mono text-[10px] uppercase ${STATUS_COLOR[a.status]}`}>
                  {STATUS_LABEL[a.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {grouped.length === 0 && <p className="font-mono text-xs text-muted-foreground">Sem conteúdos.</p>}
    </div>
  );
}

function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [name, setName] = useState("");
  const [tagName, setTagName] = useState("");
  const [error, setError] = useState("");

  const load = () => {
    listCategoriesFn().then((c) => setCategories(c as Category[])).catch(() => {});
    listTagsFn().then((t) => setTags(t as Tag[])).catch(() => {});
  };
  useEffect(() => {
    load();
  }, []);

  const run = async (fn: () => Promise<unknown>) => {
    setError("");
    try {
      await fn();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl">Categorias e etiquetas</h1>
        <p className="font-mono text-xs text-muted-foreground">Organização do conteúdo</p>
      </div>
      {error && <p className="font-mono text-xs text-destructive">{error}</p>}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="brutal-border-thick p-4">
          <h2 className="mb-3 font-display text-lg">Categorias</h2>
          <div className="mb-3 flex gap-2">
            <input className={inputClass} placeholder="Nova categoria" value={name} onChange={(e) => setName(e.target.value)} />
            <BrutalButton
              variant="cyan"
              onClick={() => {
                if (!name.trim()) return;
                run(() => saveCategoryFn({ data: { name } })).then(() => setName(""));
              }}
            >
              <Plus size={14} />
            </BrutalButton>
          </div>
          <ul className="flex flex-col gap-1">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center justify-between border-b border-secondary py-1 text-sm last:border-0">
                <span>
                  {c.name} <span className="font-mono text-[10px] text-muted-foreground">/{c.slug}</span>
                </span>
                <button className="hover:text-destructive" onClick={() => run(() => deleteCategoryFn({ data: { id: c.id } }))}>
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="brutal-border-thick p-4">
          <h2 className="mb-3 font-display text-lg">Etiquetas</h2>
          <div className="mb-3 flex gap-2">
            <input className={inputClass} placeholder="Nova etiqueta" value={tagName} onChange={(e) => setTagName(e.target.value)} />
            <BrutalButton
              variant="green"
              onClick={() => {
                if (!tagName.trim()) return;
                run(() => saveTagFn({ data: { name: tagName } })).then(() => setTagName(""));
              }}
            >
              <Plus size={14} />
            </BrutalButton>
          </div>
          <div className="flex flex-wrap gap-1">
            {tags.map((t) => (
              <span key={t.id} className="flex items-center gap-1 border border-foreground px-2 py-1 font-mono text-[10px]">
                {t.name}
                <button className="hover:text-destructive" onClick={() => run(() => deleteTagFn({ data: { id: t.id } }))}>
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MediaSection() {
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => listMediaFn().then((m) => setMedia(m as MediaRow[])).catch(() => {});
  useEffect(() => {
    load();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-3xl">Media</h1>
        <p className="font-mono text-xs text-muted-foreground">Imagens do CMS · máximo 5 MB</p>
      </div>
      {error && <p className="font-mono text-xs text-destructive">{error}</p>}

      <form
        onSubmit={async (e) => {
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
        }}
        className="flex flex-wrap items-end gap-2 brutal-border-thick p-3"
      >
        <Field label="Ficheiro">
          <input className={inputClass} type="file" name="file" accept="image/*" required />
        </Field>
        <Field label="Texto alternativo">
          <input className={inputClass} name="alt" placeholder="Descrição da imagem" />
        </Field>
        <BrutalButton variant="cyan" type="submit" disabled={busy}>
          {busy ? "A enviar..." : "Carregar"}
        </BrutalButton>
      </form>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {media.map((m) => (
          <figure key={m.id} className="brutal-border-thick p-2">
            <img src={`/media/${m.filename}`} alt={m.alt} className="h-28 w-full object-cover" />
            <figcaption className="mt-1 truncate font-mono text-[10px]">{m.original_name}</figcaption>
            <div className="mt-1 flex justify-between">
              <button
                className="font-mono text-[10px] underline"
                onClick={() => navigator.clipboard?.writeText(`/media/${m.filename}`)}
              >
                <Copy size={12} className="inline" /> URL
              </button>
              <button
                className="hover:text-destructive"
                onClick={async () => {
                  await deleteMediaFn({ data: { id: m.id } });
                  load();
                }}
              >
                <Trash2 size={12} />
              </button>
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}

function HistorySection() {
  const [rows, setRows] = useState<Array<{ id: number; action: string; entity: string; detail: string; actor: string; created_at: string }>>([]);

  useEffect(() => {
    listActivityFn().then((r) => setRows(r as typeof rows)).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-3xl">Histórico</h1>
        <p className="font-mono text-xs text-muted-foreground">Registo de atividades do CMS</p>
      </div>
      <div className="overflow-x-auto brutal-border-thick">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b-2 border-foreground bg-secondary font-mono text-[10px] uppercase">
            <tr>
              <th className="p-2">Data</th>
              <th className="p-2">Ação</th>
              <th className="p-2">Detalhe</th>
              <th className="p-2">Autor</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-secondary last:border-0">
                <td className="p-2 font-mono text-[10px]">{r.created_at.slice(0, 16)}</td>
                <td className="p-2 font-mono text-[10px] uppercase">{r.action}</td>
                <td className="p-2 text-xs">{r.detail}</td>
                <td className="p-2 text-xs">{r.actor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MessagesSection() {
  type Message = {
    id: number;
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    message: string;
    status: string;
    delivered_at: string | null;
    delivery_error: string | null;
    created_at: string;
  };
  const [rows, setRows] = useState<Message[]>([]);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  const load = () =>
    listContactMessagesFn()
      .then((r) => setRows(r as Message[]))
      .catch((e) => setError(e instanceof Error ? e.message : "Erro"));

  useEffect(() => {
    load();
  }, []);

  const shown = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Mensagens</h1>
          <p className="font-mono text-xs text-muted-foreground">Formulário de contacto do website</p>
        </div>
        <Field label="Filtrar estado">
          <select className={inputClass} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Todas</option>
            <option value="new">Novas</option>
            <option value="read">Lidas</option>
            <option value="replied">Respondidas</option>
            <option value="archived">Arquivadas</option>
          </select>
        </Field>
      </div>

      {error && <p className="font-mono text-xs text-destructive">{error}</p>}

      <div className="flex flex-col gap-3">
        {shown.map((m) => (
          <article key={m.id} className="brutal-border-thick p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-lg leading-none">{m.name}</h2>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {m.email} {m.phone && `· ${m.phone}`} {m.company && `· ${m.company}`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <span className="border border-foreground px-2 py-0.5 font-mono text-[10px] uppercase">{m.service || "Contacto"}</span>
                <span className={`px-2 py-0.5 font-mono text-[10px] uppercase ${m.status === "new" ? "bg-[var(--cyan-neo)]" : "bg-secondary"}`}>
                  {m.status}
                </span>
                <span
                  className={`px-2 py-0.5 font-mono text-[10px] uppercase ${m.delivered_at ? "bg-[var(--green-neo)]" : "bg-destructive text-destructive-foreground"}`}
                  title={m.delivery_error ?? ""}
                >
                  {m.delivered_at ? "email enviado" : "email pendente"}
                </span>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm">{m.message}</p>
            {m.delivery_error && <p className="mt-2 font-mono text-[10px] text-destructive">{m.delivery_error}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <a href={`mailto:${m.email}`} className="border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-[var(--green-neo)]">
                Responder por email
              </a>
              {(["read", "replied", "archived"] as const).map((status) => (
                <button
                  key={status}
                  className="border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-secondary"
                  onClick={async () => {
                    await setContactMessageStatusFn({ data: { id: m.id, status } });
                    load();
                  }}
                >
                  {status === "read" ? "Marcar lida" : status === "replied" ? "Respondida" : "Arquivar"}
                </button>
              ))}
              <button
                className="ml-auto border border-foreground px-2 py-1 font-mono text-[10px] hover:bg-destructive hover:text-destructive-foreground"
                onClick={async () => {
                  if (!confirm("Apagar esta mensagem?")) return;
                  await deleteContactMessageFn({ data: { id: m.id } });
                  load();
                }}
              >
                <Trash2 size={12} />
              </button>
              <span className="font-mono text-[10px] text-muted-foreground">{m.created_at.slice(0, 16)}</span>
            </div>
          </article>
        ))}
        {shown.length === 0 && <p className="font-mono text-xs text-muted-foreground">Sem mensagens.</p>}
      </div>
    </div>
  );
}

function SettingsSection() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [tokens, setTokens] = useState<ApiTokenRow[]>([]);
  const [tokenName, setTokenName] = useState("OpenBot");
  const [newToken, setNewToken] = useState("");
  const [topic, setTopic] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    getSettingsFn().then((s) => setSettings(s as Record<string, string>)).catch(() => {});
    listTokensFn().then((t) => setTokens(t as ApiTokenRow[])).catch(() => {});
  };
  useEffect(() => {
    load();
  }, []);

  const set = (key: string, value: string) => setSettings((s) => ({ ...s, [key]: value }));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl">Configurações</h1>
        <p className="font-mono text-xs text-muted-foreground">Agente, aprovação e API</p>
      </div>
      {error && <p className="font-mono text-xs text-destructive">{error}</p>}
      {saved && <p className="font-mono text-xs text-[var(--green-neo)]">Configurações guardadas.</p>}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="brutal-border-thick p-4">
          <h2 className="mb-3 font-display text-lg">Agente OpenBot</h2>
          <div className="flex flex-col gap-2">
            <Field label="Tom de voz">
              <textarea className={inputClass} rows={2} value={settings.agent_tone ?? ""} onChange={(e) => set("agent_tone", e.target.value)} />
            </Field>
            <Field label="Palavras-chave base">
              <input className={inputClass} value={settings.agent_keywords ?? ""} onChange={(e) => set("agent_keywords", e.target.value)} />
            </Field>
            <Field label="Regras do agente">
              <textarea className={inputClass} rows={4} value={settings.agent_rules ?? ""} onChange={(e) => set("agent_rules", e.target.value)} />
            </Field>
            <Field label="Modo de aprovação">
              <select className={inputClass} value={settings.approval_mode ?? "manual"} onChange={(e) => set("approval_mode", e.target.value)}>
                <option value="manual">Manual (aprovar no painel)</option>
                <option value="auto">Automático (o agente publica)</option>
              </select>
            </Field>
            <BrutalButton
              variant="cyan"
              onClick={async () => {
                setSaved(false);
                await saveSettingsFn({ data: settings });
                setSaved(true);
              }}
            >
              Guardar configurações
            </BrutalButton>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="brutal-border-thick p-4">
            <h2 className="mb-3 flex items-center gap-2 font-display text-lg">
              <KeyRound size={16} /> Tokens da API
            </h2>
            <div className="mb-3 flex gap-2">
              <input className={inputClass} value={tokenName} onChange={(e) => setTokenName(e.target.value)} />
              <BrutalButton
                variant="green"
                onClick={async () => {
                  const r = await createTokenFn({ data: { name: tokenName } });
                  setNewToken(r.token);
                  load();
                }}
              >
                Criar
              </BrutalButton>
            </div>
            {newToken && (
              <p className="mb-3 break-all border-2 border-foreground bg-[var(--cyan-neo)] p-2 font-mono text-[10px]">
                {newToken}
                <br />
                <span className="text-foreground/70">Guarde agora: não volta a ser mostrado.</span>
              </p>
            )}
            <ul className="flex flex-col gap-1">
              {tokens.map((t) => (
                <li key={t.id} className="flex items-center justify-between border-b border-secondary py-1 text-xs last:border-0">
                  <span>
                    {t.name} <span className="font-mono text-[10px] text-muted-foreground">{t.created_at.slice(0, 10)}</span>
                  </span>
                  <button className="hover:text-destructive" onClick={async () => { await revokeTokenFn({ data: { id: t.id } }); load(); }}>
                    <Trash2 size={12} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="brutal-border-thick p-4">
            <h2 className="mb-2 font-display text-lg">Gerar rascunho</h2>
            <p className="mb-2 font-mono text-[10px] text-muted-foreground">
              Cria um esqueleto de artigo a partir de um tema. O agente completa o conteúdo.
            </p>
            <div className="flex gap-2">
              <input className={inputClass} placeholder="Ex: backups para PMEs" value={topic} onChange={(e) => setTopic(e.target.value)} />
              <BrutalButton
                variant="white"
                onClick={async () => {
                  if (!topic.trim()) return;
                  await generateDraftFn({ data: { topic } });
                  setTopic("");
                  setSaved(true);
                }}
              >
                Gerar
              </BrutalButton>
            </div>
          </div>

          <div className="brutal-border-thick p-4">
            <h2 className="mb-2 font-display text-lg">API do agente</h2>
            <p className="font-mono text-[10px] leading-relaxed text-muted-foreground">
              Endpoint local: <code>POST /api/agent</code> com <code>Authorization: Bearer &lt;token&gt;</code>.
              <br />
              Ações: <code>create</code>, <code>publish</code>, <code>schedule</code>, <code>run-scheduler</code>.
              <br />
              <code>GET /api/agent</code> devolve configurações e listas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
