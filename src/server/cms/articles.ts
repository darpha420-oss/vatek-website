import { dbAll, dbFirst, dbRun, logActivity } from "./db";

export type ArticleStatus = "draft" | "review" | "approved" | "scheduled" | "published" | "archived";

export interface ArticleInput {
  id?: number;
  title: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  coverImage?: string | null;
  categoryId?: number | null;
  status?: ArticleStatus;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
  canonical?: string;
  author?: string;
  scheduledAt?: string | null;
  tagIds?: number[];
}

export interface ArticleRow {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  category_id: number | null;
  category_name: string | null;
  status: ArticleStatus;
  seo_title: string;
  seo_description: string;
  keywords: string;
  canonical: string;
  author: string;
  views: number;
  featured: number;
  published_at: string | null;
  scheduled_at: string | null;
  created_at: string;
  updated_at: string;
  tags: string;
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export async function uniqueSlug(base: string, ignoreId?: number): Promise<string> {
  let slug = base || "artigo";
  let n = 2;
  for (;;) {
    const row = await dbFirst<{ id: number }>("SELECT id FROM articles WHERE slug = ? AND id IS NOT ?", [
      slug,
      ignoreId ?? null,
    ]);
    if (!row) return slug;
    slug = `${base}-${n++}`;
  }
}

const SELECT_ARTICLE = `
  SELECT a.*, c.name AS category_name,
    COALESCE((SELECT group_concat(t.name, ', ') FROM article_tags at JOIN tags t ON t.id = at.tag_id WHERE at.article_id = a.id), '') AS tags
  FROM articles a
  LEFT JOIN categories c ON c.id = a.category_id
`;

export async function listArticles(
  filters: { status?: string; q?: string; limit?: number } = {},
): Promise<ArticleRow[]> {
  const where: string[] = [];
  const params: Array<string | number> = [];
  if (filters.status && filters.status !== "all") {
    where.push("a.status = ?");
    params.push(filters.status);
  }
  if (filters.q) {
    where.push("(a.title LIKE ? OR a.content LIKE ?)");
    params.push(`%${filters.q}%`, `%${filters.q}%`);
  }
  const sql = `${SELECT_ARTICLE}${where.length ? ` WHERE ${where.join(" AND ")}` : ""} ORDER BY a.updated_at DESC LIMIT ?`;
  params.push(filters.limit ?? 200);
  return dbAll<ArticleRow>(sql, params);
}

export async function getArticle(id: number): Promise<ArticleRow | null> {
  const row = await dbFirst<ArticleRow>(`${SELECT_ARTICLE} WHERE a.id = ?`, [id]);
  return row ?? null;
}

export async function getPublishedBySlug(slug: string): Promise<ArticleRow | null> {
  const row = await dbFirst<ArticleRow>(`${SELECT_ARTICLE} WHERE a.slug = ? AND a.status = 'published'`, [
    slug,
  ]);
  return row ?? null;
}

export async function listPublished(limit = 50): Promise<ArticleRow[]> {
  return dbAll<ArticleRow>(`${SELECT_ARTICLE} WHERE a.status = 'published' ORDER BY a.published_at DESC LIMIT ?`, [
    limit,
  ]);
}

/** Published articles in the same category, filled with the newest others when short. */
export async function listRelated(slug: string, limit = 3): Promise<ArticleRow[]> {
  const current = await getPublishedBySlug(slug);
  if (!current) return [];
  const picked: ArticleRow[] = [];
  if (current.category_id != null) {
    picked.push(
      ...(await dbAll<ArticleRow>(
        `${SELECT_ARTICLE} WHERE a.status = 'published' AND a.id != ? AND a.category_id = ? ORDER BY a.published_at DESC LIMIT ?`,
        [current.id, current.category_id, limit],
      )),
    );
  }
  if (picked.length < limit) {
    const exclude = [current.id, ...picked.map((row) => row.id)];
    const placeholders = exclude.map(() => "?").join(", ");
    const fill = await dbAll<ArticleRow>(
      `${SELECT_ARTICLE} WHERE a.status = 'published' AND a.id NOT IN (${placeholders}) ORDER BY a.published_at DESC LIMIT ?`,
      [...exclude, limit - picked.length],
    );
    picked.push(...fill);
  }
  return picked.slice(0, limit);
}

export async function saveArticle(input: ArticleInput, actor = "admin"): Promise<ArticleRow> {
  const now = new Date().toISOString();
  const slug = await uniqueSlug(input.slug ? slugify(input.slug) : slugify(input.title), input.id);
  const status = input.status ?? "draft";
  const scheduledAt = input.scheduledAt ?? null;
  const effectiveStatus = status === "published" ? "published" : scheduledAt ? "scheduled" : status;
  const publishedAt = effectiveStatus === "published" ? now : null;

  let id = input.id ?? 0;
  if (input.id) {
    await dbRun(
      `UPDATE articles SET title=?, slug=?, excerpt=?, content=?, cover_image=?, category_id=?, status=?,
        seo_title=?, seo_description=?, keywords=?, canonical=?, author=?, scheduled_at=?,
        published_at = CASE WHEN ? = 'published' AND published_at IS NULL THEN ? ELSE published_at END,
        updated_at=? WHERE id=?`,
      [
        input.title,
        slug,
        input.excerpt ?? "",
        input.content ?? "",
        input.coverImage ?? null,
        input.categoryId ?? null,
        effectiveStatus,
        input.seoTitle ?? "",
        input.seoDescription ?? "",
        input.keywords ?? "",
        input.canonical ?? "",
        input.author ?? "OpenBot",
        scheduledAt,
        effectiveStatus,
        publishedAt,
        now,
        input.id,
      ],
    );
  } else {
    const result = await dbRun(
      `INSERT INTO articles (title, slug, excerpt, content, cover_image, category_id, status,
        seo_title, seo_description, keywords, canonical, author, scheduled_at, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.title,
        slug,
        input.excerpt ?? "",
        input.content ?? "",
        input.coverImage ?? null,
        input.categoryId ?? null,
        effectiveStatus,
        input.seoTitle ?? "",
        input.seoDescription ?? "",
        input.keywords ?? "",
        input.canonical ?? "",
        input.author ?? "OpenBot",
        scheduledAt,
        publishedAt,
      ],
    );
    id = result.lastInsertRowid;
  }

  if (input.tagIds) {
    await dbRun("DELETE FROM article_tags WHERE article_id = ?", [id]);
    for (const tagId of input.tagIds) {
      await dbRun("INSERT OR IGNORE INTO article_tags (article_id, tag_id) VALUES (?, ?)", [id, tagId]);
    }
  }

  const article = (await getArticle(id))!;
  await logActivity(input.id ? "updated" : "created", "article", id, article.title, actor);
  return article;
}

export async function setArticleStatus(
  id: number,
  status: ArticleStatus,
  actor = "admin",
): Promise<ArticleRow | null> {
  const now = new Date().toISOString();
  await dbRun(
    "UPDATE articles SET status=?, published_at = CASE WHEN ? = 'published' THEN ? ELSE published_at END, updated_at=? WHERE id=?",
    [status, status, now, now, id],
  );
  const article = await getArticle(id);
  if (article) await logActivity(`status:${status}`, "article", id, article.title, actor);
  return article;
}

export async function deleteArticle(id: number, actor = "admin"): Promise<boolean> {
  const article = await getArticle(id);
  if (!article) return false;
  await dbRun("DELETE FROM articles WHERE id = ?", [id]);
  await logActivity("deleted", "article", id, article.title, actor);
  return true;
}

export async function publishDueArticles(): Promise<number> {
  const due = await dbAll<{ id: number }>(
    "SELECT id FROM articles WHERE status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= ?",
    [new Date().toISOString()],
  );
  for (const { id } of due) await setArticleStatus(id, "published", "scheduler");
  return due.length;
}

export async function incrementViews(slug: string): Promise<void> {
  await dbRun("UPDATE articles SET views = views + 1 WHERE slug = ? AND status = 'published'", [slug]);
}

export interface Stats {
  total: number;
  published: number;
  drafts: number;
  scheduled: number;
  views: number;
  categories: number;
  media: number;
}

export async function getStats(): Promise<Stats> {
  const count = async (sql: string) => (await dbFirst<{ n: number }>(sql))?.n ?? 0;
  const [total, published, drafts, scheduled, views, categories, media] = await Promise.all([
    count("SELECT COUNT(*) AS n FROM articles"),
    count("SELECT COUNT(*) AS n FROM articles WHERE status = 'published'"),
    count("SELECT COUNT(*) AS n FROM articles WHERE status IN ('draft','review','approved')"),
    count("SELECT COUNT(*) AS n FROM articles WHERE status = 'scheduled'"),
    count("SELECT COALESCE(SUM(views),0) AS n FROM articles"),
    count("SELECT COUNT(*) AS n FROM categories"),
    count("SELECT COUNT(*) AS n FROM media"),
  ]);
  return { total, published, drafts, scheduled, views, categories, media };
}

export interface ActivityRow {
  id: number;
  action: string;
  entity: string;
  entity_id: number | null;
  detail: string;
  actor: string;
  created_at: string;
}

export async function listActivity(limit = 100): Promise<ActivityRow[]> {
  return dbAll<ActivityRow>("SELECT * FROM activity ORDER BY id DESC LIMIT ?", [limit]);
}
