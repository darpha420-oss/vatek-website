import { dbAll, dbFirst, dbRun, logActivity } from "./db";
import { slugify } from "./articles";

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
}

export async function listCategories(): Promise<Category[]> {
  return dbAll<Category>(
    "SELECT c.*, (SELECT COUNT(*) FROM articles a WHERE a.category_id = c.id) AS article_count FROM categories c ORDER BY c.name",
  );
}

export async function saveCategory(input: { id?: number; name: string; description?: string }): Promise<Category> {
  const slug = slugify(input.name);
  if (input.id) {
    await dbRun("UPDATE categories SET name=?, slug=?, description=? WHERE id=?", [
      input.name,
      slug,
      input.description ?? "",
      input.id,
    ]);
    await logActivity("updated", "category", input.id, input.name);
    return (await dbFirst<Category>("SELECT * FROM categories WHERE id=?", [input.id]))!;
  }
  const result = await dbRun("INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)", [
    input.name,
    slug,
    input.description ?? "",
  ]);
  const id = result.lastInsertRowid;
  await logActivity("created", "category", id, input.name);
  return (await dbFirst<Category>("SELECT * FROM categories WHERE id=?", [id]))!;
}

export async function deleteCategory(id: number): Promise<boolean> {
  const row = await dbFirst<{ name: string }>("SELECT name FROM categories WHERE id=?", [id]);
  if (!row) return false;
  await dbRun("DELETE FROM categories WHERE id=?", [id]);
  await logActivity("deleted", "category", id, row.name);
  return true;
}

export async function listTags(): Promise<Tag[]> {
  return dbAll<Tag>("SELECT * FROM tags ORDER BY name");
}

export async function saveTag(name: string): Promise<Tag> {
  const slug = slugify(name);
  await dbRun("INSERT OR IGNORE INTO tags (name, slug) VALUES (?, ?)", [name, slug]);
  return (await dbFirst<Tag>("SELECT * FROM tags WHERE slug=?", [slug]))!;
}

export async function deleteTag(id: number): Promise<boolean> {
  const row = await dbFirst<{ name: string }>("SELECT name FROM tags WHERE id=?", [id]);
  if (!row) return false;
  await dbRun("DELETE FROM tags WHERE id=?", [id]);
  await logActivity("deleted", "tag", id, row.name);
  return true;
}
