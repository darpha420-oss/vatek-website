import { createServerFn } from "@tanstack/react-start";
import { getCookie, getRequestIP, setCookie } from "@tanstack/react-start/server";
import { dbFirst, dbRun, getSetting, logActivity, purgeActivity, setSetting } from "@/server/cms/db";
import { createSessionToken, readSessionToken, verifyPassword } from "@/server/cms/auth";
import { recordFailure, reset, retryAfterMs } from "@/server/cms/ratelimit";
import {
  deleteArticle,
  getArticle,
  getPublishedBySlug,
  getStats,
  incrementViews,
  listActivity,
  listArticles,
  listPublished,
  listRelated,
  publishDueArticles,
  saveArticle,
  setArticleStatus,
  slugify,
  type ArticleInput,
  type ArticleStatus,
} from "@/server/cms/articles";
import { deleteCategory, deleteTag, listCategories, listTags, saveCategory, saveTag } from "@/server/cms/taxonomy";
import { deleteMedia, listMedia, saveMedia } from "@/server/cms/media";
import { createAgentToken, listApiTokens, revokeAgentToken } from "@/server/cms/tokens";
import { deleteContactMessage, listContactMessages, setContactMessageStatus } from "@/server/cms/contact";

const COOKIE = "vatek_cms_session";

/** 5 tentativas falhadas em 15 min bloqueiam o login por 15 min (F-01). */
const LOGIN_MAX_FAILURES = 5;
const LOGIN_WINDOW_MS = 15 * 60_000;
const LOGIN_LOCK_MS = 15 * 60_000;
const LOGIN_FAIL_DELAY_MS = 300;

const isProd = () => process.env.NODE_ENV === "production";

function requestIp(): string {
  try {
    return getRequestIP({ xForwardedFor: true }) ?? "local";
  } catch {
    return "local";
  }
}

async function userRow(uid: number): Promise<{ username: string; session_version: number } | undefined> {
  return dbFirst<{ username: string; session_version: number }>(
    "SELECT username, session_version FROM users WHERE id = ?",
    [uid],
  );
}

async function requireSession() {
  const session = readSessionToken(getCookie(COOKIE));
  if (!session) throw new Error("Não autenticado. Inicie sessão no painel.");
  const row = await userRow(session.uid);
  if (!row || row.session_version !== session.ver) {
    throw new Error("Sessão expirada ou revogada. Inicie sessão novamente.");
  }
  return session;
}

async function adminUser(session: { uid: number }): Promise<string> {
  const row = await dbFirst<{ username: string }>("SELECT username FROM users WHERE id = ?", [session.uid]);
  return row?.username ?? "admin";
}

export const login = createServerFn({ method: "POST" })
  .validator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    const username = data.username.trim();
    const ip = requestIp();
    const key = `login:${ip}:${username.toLowerCase()}`;
    const waitMs = await retryAfterMs(key);
    if (waitMs > 0) {
      throw new Error(
        `Demasiadas tentativas falhadas. Tente novamente dentro de ${Math.ceil(waitMs / 60000)} minutos.`,
      );
    }
    const row = await dbFirst<{ id: number; password_hash: string; session_version: number }>(
      "SELECT id, password_hash, session_version FROM users WHERE username = ?",
      [username],
    );
    if (!row || !verifyPassword(data.password, row.password_hash)) {
      await recordFailure(key, LOGIN_MAX_FAILURES, LOGIN_WINDOW_MS, LOGIN_LOCK_MS);
      await logActivity("login_failed", "user", row?.id ?? null, `${username} · ${ip}`, "anonymous");
      await new Promise((resolve) => setTimeout(resolve, LOGIN_FAIL_DELAY_MS));
      throw new Error("Credenciais inválidas.");
    }
    await reset(key);
    await purgeActivity(90);
    setCookie(COOKIE, createSessionToken(row.id, row.session_version), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12,
      secure: isProd(),
    });
    await logActivity("login", "user", row.id, username, "admin");
    return { username };
  });

export const logout = createServerFn({ method: "POST" }).handler(async () => {
  const session = readSessionToken(getCookie(COOKIE));
  if (session) {
    await dbRun("UPDATE users SET session_version = session_version + 1 WHERE id = ?", [session.uid]);
    const row = await userRow(session.uid);
    await logActivity("logout", "user", session.uid, row?.username ?? "?", "admin");
  }
  setCookie(COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0, secure: isProd() });
  return { ok: true };
});

export const getSession = createServerFn({ method: "GET" }).handler(async () => {
  const session = readSessionToken(getCookie(COOKIE));
  if (!session) return { authenticated: false, username: null };
  const row = await userRow(session.uid);
  if (!row || row.session_version !== session.ver) {
    return { authenticated: false, username: null };
  }
  return { authenticated: true, username: row.username };
});

export const getDashboard = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  await publishDueArticles();
  const upcoming = await listArticles({ status: "scheduled", limit: 10 });
  const [stats, activity] = await Promise.all([getStats(), listActivity(12)]);
  return { stats, activity, upcoming };
});

export const listArticlesFn = createServerFn({ method: "GET" })
  .validator((data: { status?: string; q?: string }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return listArticles(data);
  });

export const getArticleFn = createServerFn({ method: "GET" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return getArticle(data.id);
  });

export const saveArticleFn = createServerFn({ method: "POST" })
  .validator((data: ArticleInput) => data)
  .handler(async ({ data }) => {
    const session = await requireSession();
    if (!data.title?.trim()) throw new Error("O título é obrigatório.");
    return saveArticle(data, await adminUser(session));
  });

export const setArticleStatusFn = createServerFn({ method: "POST" })
  .validator((data: { id: number; status: ArticleStatus }) => data)
  .handler(async ({ data }) => {
    const session = await requireSession();
    return setArticleStatus(data.id, data.status, await adminUser(session));
  });

export const deleteArticleFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    const session = await requireSession();
    return deleteArticle(data.id, await adminUser(session));
  });

export const listCategoriesFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  return listCategories();
});

export const saveCategoryFn = createServerFn({ method: "POST" })
  .validator((data: { id?: number; name: string; description?: string }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    if (!data.name?.trim()) throw new Error("O nome é obrigatório.");
    return saveCategory(data);
  });

export const deleteCategoryFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return deleteCategory(data.id);
  });

export const listTagsFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  return listTags();
});

export const saveTagFn = createServerFn({ method: "POST" })
  .validator((data: { name: string }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return saveTag(data.name.trim());
  });

export const deleteTagFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return deleteTag(data.id);
  });

export const listMediaFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  return listMedia();
});

export const uploadMediaFn = createServerFn({ method: "POST" })
  .validator((data: FormData) => data)
  .handler(async ({ data }) => {
    await requireSession();
    const file = data.get("file");
    const alt = String(data.get("alt") ?? "");
    if (!(file instanceof File)) throw new Error("Nenhum ficheiro recebido.");
    return saveMedia(file, alt);
  });

export const deleteMediaFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return deleteMedia(data.id);
  });

export const listActivityFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  return listActivity(200);
});

export const getSettingsFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  const keys = [
    "site_name",
    "agent_tone",
    "agent_keywords",
    "approval_mode",
    "auto_publish",
    "agent_rules",
  ];
  const values = await Promise.all(keys.map((key) => getSetting(key)));
  return Object.fromEntries(keys.map((key, index) => [key, values[index] ?? ""]));
});

export const saveSettingsFn = createServerFn({ method: "POST" })
  .validator((data: Record<string, string>) => data)
  .handler(async ({ data }) => {
    const session = await requireSession();
    for (const [key, value] of Object.entries(data)) await setSetting(key, String(value));
    await logActivity("updated", "settings", null, "Configurações do agente", await adminUser(session));
    return { ok: true };
  });

export const listTokensFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  return listApiTokens();
});

export const createTokenFn = createServerFn({ method: "POST" })
  .validator((data: { name: string }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return createAgentToken(data.name.trim() || "OpenBot");
  });

export const revokeTokenFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return revokeAgentToken(data.id);
  });

/** Builds a structured starting draft; the OpenBot agent completes the content. */
export const generateDraftFn = createServerFn({ method: "POST" })
  .validator((data: { topic: string }) => data)
  .handler(async ({ data }) => {
    const session = await requireSession();
    const topic = data.topic.trim();
    if (!topic) throw new Error("Indique o tema do artigo.");
    const title = topic.charAt(0).toUpperCase() + topic.slice(1);
    const content = [
      `## ${title}`,
      "",
      "> Rascunho inicial gerado pelo AI-CMS. O agente OpenBot completa o conteúdo antes da publicação.",
      "",
      "## Contexto",
      "",
      "O que é e porque importa para as empresas em Moçambique.",
      "",
      "## Como aplicar na sua empresa",
      "",
      "1. Avaliar a situação actual.",
      "2. Definir prioridades e responsáveis.",
      "3. Implementar e medir resultados.",
      "",
      "## Serviços VATEK relacionados",
      "",
      "- [Cibersegurança](/servicos)",
      "- [Consultoria IT](/servicos)",
      "- [Transformação digital](/servicos)",
      "",
      "## Precisa de ajuda?",
      "",
      "[Solicitar proposta](/contacto)",
    ].join("\n");
    return saveArticle(
      {
        title,
        slug: slugify(title),
        excerpt: `Guia prático: ${title.toLowerCase()}.`,
        content,
        status: "draft",
        seoTitle: `${title} | VATEK`,
        seoDescription: `Guia VATEK sobre ${title.toLowerCase()} para empresas em Moçambique.`,
        keywords: (await getSetting("agent_keywords")) ?? "",
        author: "OpenBot",
      },
      await adminUser(session),
    );
  });

export const runSchedulerFn = createServerFn({ method: "POST" }).handler(async () => {
  await requireSession();
  return { published: await publishDueArticles() };
});

export const listPublishedFn = createServerFn({ method: "GET" }).handler(async () => {
  await publishDueArticles();
  return listPublished();
});

export const getPublishedFn = createServerFn({ method: "GET" })
  .validator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    await publishDueArticles();
    const article = await getPublishedBySlug(data.slug);
    if (article) await incrementViews(data.slug);
    return article;
  });

export const getRelatedFn = createServerFn({ method: "GET" })
  .validator((data: { slug: string }) => data)
  .handler(async ({ data }) => listRelated(data.slug));

export const listContactMessagesFn = createServerFn({ method: "GET" }).handler(async () => {
  await requireSession();
  return listContactMessages();
});

export const setContactMessageStatusFn = createServerFn({ method: "POST" })
  .validator((data: { id: number; status: "new" | "read" | "replied" | "archived" }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return setContactMessageStatus(data.id, data.status);
  });

export const deleteContactMessageFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireSession();
    return deleteContactMessage(data.id);
  });
