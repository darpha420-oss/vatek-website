// Publishes one news markdown file from the shared content folder into the local AI-CMS.
// Usage: node scripts/publish-news.mjs <file.md>
import { DatabaseSync } from "node:sqlite";
import { createHmac, randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("Uso: node scripts/publish-news.mjs <file.md>");
  process.exit(1);
}

const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const lines = raw.split("\n");
const title = (lines.find((l) => l.startsWith("# ")) ?? "# Sem título").slice(2).trim();
const meta = (key) => (raw.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1] ?? "").trim();

const categorySlug = meta("Categoria");
const categoryName = meta("CategoriaNome");
const featured = meta("Destaque").toLowerCase() === "sim" ? 1 : 0;
const tags = meta("Tags").split(",").map((t) => t.trim()).filter(Boolean);
const seoTitle = (raw.match(/SEO title:\*\*\s*(.+)/)?.[1] ?? title).trim();
const seoDescription = (raw.match(/Meta description:\*\*\s*(.+)/)?.[1] ?? "").trim();
const keywords = (raw.match(/Palavras-chave:\*\*\s*(.+)/)?.[1] ?? "").trim();

const resumoStart = lines.findIndex((l) => l.startsWith("## Resumo"));
const fontesStart = lines.findIndex((l) => l.startsWith("## Fontes"));
const body = lines.slice(resumoStart >= 0 ? resumoStart : 0, fontesStart > 0 ? fontesStart : lines.length).join("\n").trim();
const fontes = fontesStart >= 0 ? lines.slice(fontesStart).join("\n").trim() : "";
const content = [body, fontes].filter(Boolean).join("\n\n");
const excerptRaw =
  body.split("\n").find((l) => l.trim() && !l.startsWith("#"))?.replace(/\*\*/g, "").replace(/`/g, "").replace(/\s+/g, " ").trim() ?? "";
const excerpt = excerptRaw.length > 220 ? `${excerptRaw.slice(0, 219).trimEnd()}…` : excerptRaw;

const db = new DatabaseSync(join(process.cwd(), "data/cms.db"));
const secret = readFileSync(join(process.cwd(), "data/session.secret"), "utf8").trim();
const token = `vtek_news_${randomBytes(12).toString("base64url")}`;
const tokenHash = createHmac("sha256", secret).update(token).digest("hex");
db.prepare("INSERT INTO api_tokens (name, token_hash) VALUES (?, ?)").run("publish-news", tokenHash);

let category = categorySlug ? db.prepare("SELECT id FROM categories WHERE slug = ?").get(categorySlug) : undefined;
if (categorySlug && !category) {
  db.prepare("INSERT INTO categories (name, slug, description) VALUES (?, ?, '')").run(categoryName || categorySlug, categorySlug);
  category = db.prepare("SELECT id FROM categories WHERE slug = ?").get(categorySlug);
}

const base = "http://localhost:8080";
const auth = { authorization: `Bearer ${token}`, "content-type": "application/json" };

async function call(payload) {
  const response = await fetch(`${base}/api/agent`, {
    method: "POST",
    headers: auth,
    body: JSON.stringify(payload),
  });
  return { status: response.status, body: await response.json().catch(() => null) };
}

const slugify = (value) =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

try {
  const created = await call({
    action: "create",
    title,
    content,
    excerpt,
    category_id: category?.id ?? null,
    seo_title: seoTitle,
    seo_description: seoDescription,
    keywords,
    author: "VATEK DEV",
  });
  if (created.status !== 200) throw new Error(`Falha ao criar: ${JSON.stringify(created.body)}`);
  const id = created.body.article.id;

  db.prepare("UPDATE articles SET status = 'approved' WHERE id = ?").run(id);
  const published = await call({ action: "publish", id });
  if (published.status !== 200) throw new Error(`Falha ao publicar: ${JSON.stringify(published.body)}`);

  db.prepare("UPDATE articles SET featured = ? WHERE id = ?").run(featured, id);
  for (const name of tags) {
    db.prepare("INSERT OR IGNORE INTO tags (name, slug) VALUES (?, ?)").run(name, slugify(name));
    const tag = db.prepare("SELECT id FROM tags WHERE name = ?").get(name);
    db.prepare("INSERT OR IGNORE INTO article_tags (article_id, tag_id) VALUES (?, ?)").run(id, tag.id);
  }

  const row = db.prepare("SELECT id, slug, status, featured, published_at FROM articles WHERE id = ?").get(id);
  console.log("publicado:", JSON.stringify(row));
  console.log("url:", `${base}/blog/${row.slug}`);
} finally {
  db.prepare("DELETE FROM api_tokens WHERE token_hash = ?").run(tokenHash);
  db.close();
}
