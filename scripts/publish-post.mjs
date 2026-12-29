// Publishes one markdown post from the shared content folder into the local AI-CMS.
// Usage: node scripts/publish-post.mjs <file.md>
import { DatabaseSync } from "node:sqlite";
import { createHmac, randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("Uso: node scripts/publish-post.mjs <file.md>");
  process.exit(1);
}

const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const lines = raw.split("\n");
const title = (lines.find((l) => l.startsWith("# ")) ?? "# Sem título").slice(2).trim();

const start = lines.findIndex((l) => l.startsWith("## Resumo"));
const end = lines.findIndex((l) => l.startsWith("## Legenda para redes sociais"));
const bodyLines = lines.slice(start >= 0 ? start : 0, end > 0 ? end : lines.length);
const sourcesStart = lines.findIndex((l) => l.startsWith("## Fontes"));
const sources = sourcesStart >= 0 ? lines.slice(sourcesStart).join("\n").trim() : "";
const content = [bodyLines.join("\n").trim(), sources].filter(Boolean).join("\n\n");

const summaryBlock = bodyLines
  .slice(bodyLines.findIndex((l) => l.startsWith("## Resumo")) + 1)
  .join(" ")
  .split(/\n## /)[0]
  .trim();
const excerpt = summaryBlock.replace(/\s+/g, " ").slice(0, 180);

const seoTitle = (raw.match(/SEO title:\*\*\s*(.+)/)?.[1] ?? title).replace(/\s*\(\d+ caracteres\)\s*$/, "").trim();
const seoDescription = (raw.match(/Meta description:\*\*\s*(.+)/)?.[1] ?? "").replace(/\s*\(\d+\)\s*$/, "").trim();
const keywords = (raw.match(/Palavras-chave:\*\*\s*(.+)/)?.[1] ?? "").trim();

const db = new DatabaseSync(join(process.cwd(), "data/cms.db"));
const secret = readFileSync(join(process.cwd(), "data/session.secret"), "utf8").trim();
const token = `vtek_pub_${randomBytes(12).toString("base64url")}`;
const tokenHash = createHmac("sha256", secret).update(token).digest("hex");
db.prepare("INSERT INTO api_tokens (name, token_hash) VALUES (?, ?)").run("publish-test", tokenHash);
const category = db.prepare("SELECT id FROM categories WHERE slug = 'ciberseguranca'").get();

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
  });
  console.log("create:", created.status, JSON.stringify(created.body));
  if (created.status !== 200) throw new Error("Falha ao criar o artigo");

  const id = created.body.article.id;
  db.prepare("UPDATE articles SET status = 'approved' WHERE id = ?").run(id);

  const published = await call({ action: "publish", id });
  console.log("publish:", published.status, JSON.stringify(published.body));

  const row = db.prepare("SELECT id, slug, status, published_at FROM articles WHERE id = ?").get(id);
  console.log("db:", JSON.stringify(row));
  console.log("url:", `${base}/blog/${row.slug}`);
} finally {
  db.prepare("DELETE FROM api_tokens WHERE token_hash = ?").run(tokenHash);
  db.close();
}
