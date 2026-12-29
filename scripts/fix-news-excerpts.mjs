// Removes markdown markers from news excerpts already stored in the CMS.
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = "C:/Users/ASUS/OpenBot/Shared/vatek-content/noticias-2026-12-21";
const db = new DatabaseSync(join(process.cwd(), "data/cms.db"));
const slugify = (value) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);

for (const file of readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
  const raw = readFileSync(join(dir, file), "utf8").replace(/\r\n/g, "\n");
  const lines = raw.split("\n");
  const title = (lines.find((l) => l.startsWith("# ")) ?? "").slice(2).trim();
  const start = lines.findIndex((l) => l.startsWith("## Resumo"));
  const end = lines.findIndex((l) => l.startsWith("## Fontes"));
  const body = lines.slice(start + 1, end > 0 ? end : lines.length);
  const clean = (body.find((l) => l.trim() && !l.startsWith("#")) ?? "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const excerpt = clean.length > 220 ? `${clean.slice(0, 219).trimEnd()}…` : clean;
  const result = db.prepare("UPDATE articles SET excerpt = ? WHERE slug = ?").run(excerpt, slugify(title));
  console.log(file, "→", result.changes, "linha(s)");
}
db.close();
