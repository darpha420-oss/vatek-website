import { createFileRoute } from "@tanstack/react-router";
import { dbRun, getSetting, logActivity } from "@/server/cms/db";
import { verifyAgentToken } from "@/server/cms/tokens";
import { allow } from "@/server/cms/ratelimit";
import { securityHeaders } from "@/server/security-headers";
import {
  getArticle,
  listArticles,
  listPublished,
  publishDueArticles,
  saveArticle,
  setArticleStatus,
  slugify,
} from "@/server/cms/articles";
import { listCategories } from "@/server/cms/taxonomy";

/** 60 pedidos por minuto e por token (F-14 do plano). */
const AGENT_MAX_PER_MIN = 60;
const AGENT_WINDOW_MS = 60_000;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...securityHeaders(false) },
  });
}

async function checkAuth(request: Request): Promise<{ ok: boolean; error?: string; status?: number }> {
  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : undefined;
  const authorized = token ? await verifyAgentToken(token) : false;
  if (!authorized || !token) {
    const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for") ?? "local";
    await logActivity("unauthorized", "api_agent", null, `token inválido/ausente · ${ip}`, "anonymous");
    return { ok: false, error: "unauthorized", status: 401 };
  }
  if (!(await allow(`agent:${token.slice(-12)}`, AGENT_MAX_PER_MIN, AGENT_WINDOW_MS))) {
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
    getSetting("agent_rules"),
  ]);
  return { site_name, tone, keywords, approval_mode, auto_publish, rules };
}

export const Route = createFileRoute("/api/agent")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const auth = await checkAuth(request);
        if (!auth.ok) return json({ ok: false, error: auth.error }, auth.status);
        await publishDueArticles();
        const [settings, categories, drafts, published] = await Promise.all([
          settingsSnapshot(),
          listCategories(),
          listArticles({ status: "draft", limit: 50 }),
          listPublished(50),
        ]);
        return json({
          ok: true,
          settings,
          categories: categories.map((c) => ({ id: c.id, name: c.name })),
          drafts: drafts.map((a) => ({ id: a.id, title: a.title, slug: a.slug })),
          published: published.map((a) => ({ id: a.id, title: a.title, slug: a.slug })),
        });
      },
      POST: async ({ request }) => {
        const auth = await checkAuth(request);
        if (!auth.ok) return json({ ok: false, error: auth.error }, auth.status);
        let body: Record<string, unknown>;
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return json({ ok: false, error: "invalid json" }, 400);
        }
        const action = String(body.action ?? "");

        if (action === "create") {
          const title = String(body.title ?? "").trim();
          if (!title) return json({ ok: false, error: "title required" }, 400);
          const categoryId = body.category_id ? Number(body.category_id) : null;
          const keywords = String(body.keywords ?? (await getSetting("agent_keywords")) ?? "");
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
              author: "OpenBot",
            },
            "agent",
          );
          return json({ ok: true, article: { id: article.id, slug: article.slug, status: article.status } });
        }

        if (action === "publish") {
          const id = Number(body.id);
          const article = await getArticle(id);
          if (!article) return json({ ok: false, error: "not found" }, 404);
          if ((await getSetting("approval_mode")) === "manual" && article.status !== "approved") {
            return json(
              { ok: false, error: "approval required", hint: "Approve the article in the panel first." },
              409,
            );
          }
          const updated = await setArticleStatus(id, "published", "agent");
          return json({ ok: true, article: { id: updated?.id, status: updated?.status } });
        }

        if (action === "schedule") {
          const id = Number(body.id);
          const when = String(body.scheduled_at ?? "");
          if (!when) return json({ ok: false, error: "scheduled_at required" }, 400);
          const article = await getArticle(id);
          if (!article) return json({ ok: false, error: "not found" }, 404);
          await setArticleStatus(id, "scheduled", "agent");
          await dbRun("UPDATE articles SET scheduled_at = ? WHERE id = ?", [when, id]);
          return json({ ok: true, article: { id, status: "scheduled", scheduled_at: when } });
        }

        if (action === "run-scheduler") {
          return json({ ok: true, published: await publishDueArticles() });
        }

        return json({ ok: false, error: "unknown action" }, 400);
      },
    },
  },
});
