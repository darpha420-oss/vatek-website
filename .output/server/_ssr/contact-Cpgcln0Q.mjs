import process from "node:process";
import { Buffer } from "node:buffer";
import { scryptSync, timingSafeEqual, randomBytes, createHmac } from "node:crypto";
import { writeFileSync, existsSync, unlinkSync, readFileSync, mkdirSync } from "node:fs";
import { extname, join } from "node:path";
const __vite_import_meta_env__ = { "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SSR": true, "TSS_DEV_SERVER": "false", "TSS_DEV_SSR_STYLES_BASEPATH": "/", "TSS_DEV_SSR_STYLES_ENABLED": "true", "TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false", "TSS_INLINE_CSS_ENABLED": "false", "TSS_ROUTER_BASEPATH": "", "TSS_SERVER_FN_BASE": "/_serverFn/", "VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY": "G-07D8ZPNEZN" };
const root = process.cwd();
const dataDir = join(root, "data");
const uploadsDir = join(dataDir, "uploads");
const dbPath = join(dataDir, "cms.db");
function cloudflareEnv() {
  const bindings = globalThis.__env__;
  if (bindings && (bindings.DB || bindings.MEDIA)) return bindings;
  return null;
}
function isCloudRuntime() {
  return cloudflareEnv() !== null;
}
try {
  mkdirSync(uploadsDir, { recursive: true });
} catch {
}
function env(name) {
  const binding = cloudflareEnv()?.[name];
  if (typeof binding === "string" && binding) return binding;
  const fromProcess = process.env[name];
  if (fromProcess) return fromProcess;
  try {
    const viteEnv = __vite_import_meta_env__;
    return viteEnv?.[name];
  } catch {
    return void 0;
  }
}
function sessionSecret() {
  const fromEnv = env("CMS_SESSION_SECRET");
  if (fromEnv) return fromEnv;
  if (isCloudRuntime()) {
    throw new Error("CMS_SESSION_SECRET não configurado no Worker. Defina o segredo nas variáveis da Cloudflare.");
  }
  const file = join(dataDir, "session.secret");
  if (!existsSync(file)) writeFileSync(file, randomBytes(32).toString("hex"), "utf8");
  return readFileSync(file, "utf8").trim();
}
function adminBootstrapPassword() {
  const fromEnv = env("CMS_ADMIN_PASSWORD");
  if (fromEnv) return fromEnv;
  if (isCloudRuntime()) {
    console.warn(
      "[VATEK CMS] CMS_ADMIN_PASSWORD não definido no Worker: o utilizador admin não será criado até configurar o segredo."
    );
    return null;
  }
  const file = join(dataDir, "admin-password.txt");
  if (existsSync(file)) return readFileSync(file, "utf8").trim();
  const generated = randomBytes(12).toString("base64url");
  console.warn(
    "[VATEK CMS] Password inicial do admin (mostrada apenas esta vez, não é guardada em ficheiro):",
    generated
  );
  return generated;
}
const SESSION_TTL_MS = 1e3 * 60 * 60 * 12;
function hashPassword(password) {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${derived.toString("hex")}`;
}
function verifyPassword(password, stored) {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
function sign(payload) {
  return createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
}
function createSessionToken(userId, sessionVersion) {
  const payload = Buffer.from(
    JSON.stringify({
      uid: userId,
      ver: sessionVersion,
      exp: Date.now() + SESSION_TTL_MS
    })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
function readSessionToken(token) {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (typeof parsed.uid !== "number" || typeof parsed.ver !== "number" || parsed.exp < Date.now())
      return null;
    return parsed;
  } catch {
    return null;
  }
}
function createApiToken() {
  return `vtek_${randomBytes(24).toString("base64url")}`;
}
function hashApiToken(token) {
  return createHmac("sha256", sessionSecret()).update(token).digest("hex");
}
function normalizeParams(params = []) {
  return params.map((value) => {
    if (value === void 0) return null;
    if (typeof value === "boolean") return value ? 1 : 0;
    return value;
  });
}
function createD1Driver(d1) {
  const bind = (sql, params) => {
    const stmt = d1.prepare(sql);
    const values = normalizeParams(params);
    return values.length ? stmt.bind(...values) : stmt;
  };
  return {
    async first(sql, params) {
      const row = await bind(sql, params).first();
      return row ?? void 0;
    },
    async all(sql, params) {
      const result = await bind(sql, params).all();
      return result.results ?? [];
    },
    async run(sql, params) {
      const result = await bind(sql, params).run();
      return {
        changes: Number(result.meta?.changes ?? 0),
        lastInsertRowid: Number(result.meta?.last_row_id ?? 0)
      };
    },
    async exec(sql) {
      await d1.exec(sql);
    }
  };
}
async function createNodeDriver() {
  const sqliteSpecifier = "node:sqlite";
  const sqlite = await import(
    /* @vite-ignore */
    sqliteSpecifier
  );
  const db = new sqlite.DatabaseSync(dbPath);
  db.exec(SCHEMA_NODE);
  return {
    async first(sql, params) {
      const row = db.prepare(sql).get(...normalizeParams(params));
      return row ?? void 0;
    },
    async all(sql, params) {
      return db.prepare(sql).all(...normalizeParams(params));
    },
    async run(sql, params) {
      const result = db.prepare(sql).run(...normalizeParams(params));
      return {
        changes: Number(result.changes ?? 0),
        lastInsertRowid: Number(result.lastInsertRowid ?? 0)
      };
    },
    async exec(sql) {
      db.exec(sql);
    }
  };
}
const SCHEMA_TABLES = `
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  session_version INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS tags (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  cover_image TEXT,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  keywords TEXT NOT NULL DEFAULT '',
  canonical TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT 'OpenBot',
  views INTEGER NOT NULL DEFAULT 0,
  featured INTEGER NOT NULL DEFAULT 0,
  published_at TEXT,
  scheduled_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS article_tags (
  article_id INTEGER NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);

CREATE TABLE IF NOT EXISTS media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  filename TEXT NOT NULL UNIQUE,
  original_name TEXT NOT NULL,
  mime TEXT NOT NULL,
  size INTEGER NOT NULL,
  alt TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id INTEGER,
  detail TEXT NOT NULL DEFAULT '',
  actor TEXT NOT NULL DEFAULT 'admin',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS api_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  last_used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  service TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  delivered_at TEXT,
  delivery_error TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  hits TEXT NOT NULL DEFAULT '[]',
  locked_until INTEGER NOT NULL DEFAULT 0
);
`;
const SCHEMA_NODE = `PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
${SCHEMA_TABLES}`;
const SCHEMA_STATEMENTS = SCHEMA_TABLES.split(";").map((statement) => statement.trim()).filter(Boolean);
const DEFAULT_CATEGORIES = [
  ["Cibersegurança", "ciberseguranca", "Proteção de empresas, redes e dados."],
  ["Consultoria IT", "consultoria-it", "Estratégia tecnológica e transformação digital."],
  ["Redes", "redes", "Infraestrutura de rede, Wi-Fi e conectividade."],
  ["Cloud", "cloud", "Cloud computing, backups e continuidade de serviço."],
  ["Infraestrutura", "infraestrutura", "Servidores, suporte e sistemas empresariais."],
  ["Transformação Digital", "transformacao-digital", "Automação, IA e processos digitais."],
  ["Websites", "websites", "Criação de websites e presença digital."]
];
async function ensureColumn(driver, table, column, definition) {
  try {
    await driver.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/duplicate column|already exists/i.test(message)) throw error;
  }
}
async function seed(driver) {
  const bootstrapPassword = adminBootstrapPassword();
  const userCount = await driver.first("SELECT COUNT(*) AS n FROM users");
  if ((userCount?.n ?? 0) === 0 && bootstrapPassword) {
    await driver.run("INSERT INTO users (username, password_hash) VALUES (?, ?)", [
      "admin",
      hashPassword(bootstrapPassword)
    ]);
  }
  const catCount = await driver.first("SELECT COUNT(*) AS n FROM categories");
  if ((catCount?.n ?? 0) === 0) {
    for (const [name, slug, description] of DEFAULT_CATEGORIES) {
      await driver.run("INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)", [
        name,
        slug,
        description
      ]);
    }
  }
  const defaults = {
    site_name: "VATEK",
    agent_tone: "Profissional, direto e técnico, em português de Moçambique.",
    agent_keywords: "cibersegurança Moçambique, empresa de TI Maputo, criação de websites Moçambique, transformação digital",
    approval_mode: "manual",
    auto_publish: "false",
    agent_rules: "Não inventar clientes, testemunhos, projetos, estatísticas ou serviços. Usar apenas factos documentados. Ligar sempre aos serviços reais da VATEK."
  };
  for (const [key, value] of Object.entries(defaults)) {
    await driver.run("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)", [key, value]);
  }
  const articleCount = await driver.first("SELECT COUNT(*) AS n FROM articles");
  if ((articleCount?.n ?? 0) === 0) {
    const category = await driver.first("SELECT id FROM categories WHERE slug = ?", [
      "ciberseguranca"
    ]);
    const insertArticle = `INSERT INTO articles (title, slug, excerpt, content, category_id, status, seo_title, seo_description, keywords, author, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await driver.run(insertArticle, [
      "Bem-vindo ao Blog VATEK",
      "bem-vindo-ao-blog-vatek",
      "Conteúdo sobre tecnologia, cibersegurança e transformação digital em Moçambique.",
      "## Bem-vindo\n\nEste é o espaço onde partilhamos conhecimento prático sobre tecnologia, cibersegurança, redes, cloud e transformação digital em Moçambique.\n\n## O que vai encontrar\n\n- Guias práticos para empresas e equipas de TI\n- Alertas de segurança e boas práticas\n- Ideias de automação e inteligência artificial\n\nEste artigo é um exemplo de demonstração do VATEK AI-CMS.",
      category?.id ?? null,
      "published",
      "Bem-vindo ao Blog VATEK",
      "Artigos sobre tecnologia, cibersegurança e transformação digital em Moçambique.",
      "tecnologia Moçambique, cibersegurança, blog VATEK",
      "VATEK",
      (/* @__PURE__ */ new Date()).toISOString()
    ]);
    await driver.run(insertArticle, [
      "Rascunho de exemplo: backups para PMEs",
      "rascunho-exemplo-backups-pmes",
      "Artigo de demonstração em rascunho.",
      "## Rascunho\n\nEste é um artigo de demonstração em rascunho. Edite ou apague no painel.\n\nConteúdo a completar pelo agente.",
      category?.id ?? null,
      "draft",
      "Backups para PMEs",
      "Porque os backups importam para pequenas e médias empresas.",
      "backups, PME, Moçambique",
      "OpenBot",
      null
    ]);
  }
}
async function initialize(driver) {
  for (const statement of SCHEMA_STATEMENTS) await driver.run(statement);
  await ensureColumn(driver, "articles", "featured", "INTEGER NOT NULL DEFAULT 0");
  await ensureColumn(driver, "users", "session_version", "INTEGER NOT NULL DEFAULT 0");
  await seed(driver);
}
let driverPromise = null;
function getDb() {
  if (!driverPromise) {
    driverPromise = (async () => {
      const cf = cloudflareEnv();
      const d1 = cf?.DB;
      const driver = d1 ? createD1Driver(d1) : await createNodeDriver();
      await initialize(driver);
      return driver;
    })().catch((error) => {
      driverPromise = null;
      throw error;
    });
  }
  return driverPromise;
}
async function dbFirst(sql, params = []) {
  return (await getDb()).first(sql, params);
}
async function dbAll(sql, params = []) {
  return (await getDb()).all(sql, params);
}
async function dbRun(sql, params = []) {
  return (await getDb()).run(sql, params);
}
async function purgeActivity(days = 90) {
  const result = await dbRun("DELETE FROM activity WHERE created_at < datetime('now', ?)", [`-${days} days`]);
  return result.changes;
}
async function getSetting(key) {
  const row = await dbFirst("SELECT value FROM settings WHERE key = ?", [key]);
  return row?.value ?? null;
}
async function setSetting(key, value) {
  await dbRun(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    [key, value]
  );
}
async function logActivity(action, entity, entityId, detail, actor = "admin") {
  await dbRun("INSERT INTO activity (action, entity, entity_id, detail, actor) VALUES (?, ?, ?, ?, ?)", [
    action,
    entity,
    entityId,
    detail,
    actor
  ]);
}
let lastSweep = 0;
function sweep(now) {
  if (now - lastSweep < 10 * 60 * 1e3) return;
  lastSweep = now;
  void dbRun("DELETE FROM rate_limits WHERE locked_until < ? AND locked_until > 0", [now - 36e5]).catch(
    () => void 0
  );
}
async function readBucket(key) {
  const row = await dbFirst("SELECT hits, locked_until FROM rate_limits WHERE key = ?", [key]);
  if (!row) return { hits: [], lockedUntil: 0 };
  try {
    const parsed = JSON.parse(row.hits);
    return {
      hits: Array.isArray(parsed) ? parsed.filter((t) => typeof t === "number") : [],
      lockedUntil: Number(row.locked_until) || 0
    };
  } catch {
    return { hits: [], lockedUntil: Number(row.locked_until) || 0 };
  }
}
async function writeBucket(key, hits, lockedUntil) {
  await dbRun(
    "INSERT INTO rate_limits (key, hits, locked_until) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET hits = excluded.hits, locked_until = excluded.locked_until",
    [key, JSON.stringify(hits), lockedUntil]
  );
}
async function allow(key, max, windowMs, lockMs = 0, now = Date.now()) {
  sweep(now);
  const bucket = await readBucket(key);
  if (bucket.lockedUntil > now) return false;
  const hits = bucket.hits.filter((t) => t > now - windowMs);
  hits.push(now);
  const exceeded = hits.length > max;
  const lockedUntil = exceeded && lockMs > 0 ? now + lockMs : 0;
  await writeBucket(key, hits, lockedUntil);
  return !exceeded;
}
async function recordFailure(key, max, windowMs, lockMs, now = Date.now()) {
  sweep(now);
  const bucket = await readBucket(key);
  const hits = bucket.hits.filter((t) => t > now - windowMs);
  hits.push(now);
  const lockedUntil = hits.length >= max ? now + lockMs : bucket.lockedUntil;
  await writeBucket(key, hits, lockedUntil);
  return lockedUntil <= now;
}
async function reset(key) {
  await dbRun("DELETE FROM rate_limits WHERE key = ?", [key]);
}
async function retryAfterMs(key, now = Date.now()) {
  const bucket = await readBucket(key);
  return Math.max(0, bucket.lockedUntil - now);
}
function slugify(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90);
}
async function uniqueSlug(base, ignoreId) {
  let slug = base || "artigo";
  let n = 2;
  for (; ; ) {
    const row = await dbFirst("SELECT id FROM articles WHERE slug = ? AND id IS NOT ?", [
      slug,
      ignoreId ?? null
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
async function listArticles(filters = {}) {
  const where = [];
  const params = [];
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
  return dbAll(sql, params);
}
async function getArticle(id) {
  const row = await dbFirst(`${SELECT_ARTICLE} WHERE a.id = ?`, [id]);
  return row ?? null;
}
async function getPublishedBySlug(slug) {
  const row = await dbFirst(`${SELECT_ARTICLE} WHERE a.slug = ? AND a.status = 'published'`, [
    slug
  ]);
  return row ?? null;
}
async function listPublished(limit = 50) {
  return dbAll(`${SELECT_ARTICLE} WHERE a.status = 'published' ORDER BY a.published_at DESC LIMIT ?`, [
    limit
  ]);
}
async function listRelated(slug, limit = 3) {
  const current = await getPublishedBySlug(slug);
  if (!current) return [];
  const picked = [];
  if (current.category_id != null) {
    picked.push(
      ...await dbAll(
        `${SELECT_ARTICLE} WHERE a.status = 'published' AND a.id != ? AND a.category_id = ? ORDER BY a.published_at DESC LIMIT ?`,
        [current.id, current.category_id, limit]
      )
    );
  }
  if (picked.length < limit) {
    const exclude = [current.id, ...picked.map((row) => row.id)];
    const placeholders = exclude.map(() => "?").join(", ");
    const fill = await dbAll(
      `${SELECT_ARTICLE} WHERE a.status = 'published' AND a.id NOT IN (${placeholders}) ORDER BY a.published_at DESC LIMIT ?`,
      [...exclude, limit - picked.length]
    );
    picked.push(...fill);
  }
  return picked.slice(0, limit);
}
async function saveArticle(input, actor = "admin") {
  const now = (/* @__PURE__ */ new Date()).toISOString();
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
        input.id
      ]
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
        publishedAt
      ]
    );
    id = result.lastInsertRowid;
  }
  if (input.tagIds) {
    await dbRun("DELETE FROM article_tags WHERE article_id = ?", [id]);
    for (const tagId of input.tagIds) {
      await dbRun("INSERT OR IGNORE INTO article_tags (article_id, tag_id) VALUES (?, ?)", [id, tagId]);
    }
  }
  const article = await getArticle(id);
  await logActivity(input.id ? "updated" : "created", "article", id, article.title, actor);
  return article;
}
async function setArticleStatus(id, status, actor = "admin") {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  await dbRun(
    "UPDATE articles SET status=?, published_at = CASE WHEN ? = 'published' THEN ? ELSE published_at END, updated_at=? WHERE id=?",
    [status, status, now, now, id]
  );
  const article = await getArticle(id);
  if (article) await logActivity(`status:${status}`, "article", id, article.title, actor);
  return article;
}
async function deleteArticle(id, actor = "admin") {
  const article = await getArticle(id);
  if (!article) return false;
  await dbRun("DELETE FROM articles WHERE id = ?", [id]);
  await logActivity("deleted", "article", id, article.title, actor);
  return true;
}
async function publishDueArticles() {
  const due = await dbAll(
    "SELECT id FROM articles WHERE status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= ?",
    [(/* @__PURE__ */ new Date()).toISOString()]
  );
  for (const { id } of due) await setArticleStatus(id, "published", "scheduler");
  return due.length;
}
async function incrementViews(slug) {
  await dbRun("UPDATE articles SET views = views + 1 WHERE slug = ? AND status = 'published'", [slug]);
}
async function getStats() {
  const count = async (sql) => (await dbFirst(sql))?.n ?? 0;
  const [total, published, drafts, scheduled, views, categories, media] = await Promise.all([
    count("SELECT COUNT(*) AS n FROM articles"),
    count("SELECT COUNT(*) AS n FROM articles WHERE status = 'published'"),
    count("SELECT COUNT(*) AS n FROM articles WHERE status IN ('draft','review','approved')"),
    count("SELECT COUNT(*) AS n FROM articles WHERE status = 'scheduled'"),
    count("SELECT COALESCE(SUM(views),0) AS n FROM articles"),
    count("SELECT COUNT(*) AS n FROM categories"),
    count("SELECT COUNT(*) AS n FROM media")
  ]);
  return { total, published, drafts, scheduled, views, categories, media };
}
async function listActivity(limit = 100) {
  return dbAll("SELECT * FROM activity ORDER BY id DESC LIMIT ?", [limit]);
}
async function listCategories() {
  return dbAll(
    "SELECT c.*, (SELECT COUNT(*) FROM articles a WHERE a.category_id = c.id) AS article_count FROM categories c ORDER BY c.name"
  );
}
async function saveCategory(input) {
  const slug = slugify(input.name);
  if (input.id) {
    await dbRun("UPDATE categories SET name=?, slug=?, description=? WHERE id=?", [
      input.name,
      slug,
      input.description ?? "",
      input.id
    ]);
    await logActivity("updated", "category", input.id, input.name);
    return await dbFirst("SELECT * FROM categories WHERE id=?", [input.id]);
  }
  const result = await dbRun("INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)", [
    input.name,
    slug,
    input.description ?? ""
  ]);
  const id = result.lastInsertRowid;
  await logActivity("created", "category", id, input.name);
  return await dbFirst("SELECT * FROM categories WHERE id=?", [id]);
}
async function deleteCategory(id) {
  const row = await dbFirst("SELECT name FROM categories WHERE id=?", [id]);
  if (!row) return false;
  await dbRun("DELETE FROM categories WHERE id=?", [id]);
  await logActivity("deleted", "category", id, row.name);
  return true;
}
async function listTags() {
  return dbAll("SELECT * FROM tags ORDER BY name");
}
async function saveTag(name) {
  const slug = slugify(name);
  await dbRun("INSERT OR IGNORE INTO tags (name, slug) VALUES (?, ?)", [name, slug]);
  return await dbFirst("SELECT * FROM tags WHERE slug=?", [slug]);
}
async function deleteTag(id) {
  const row = await dbFirst("SELECT name FROM tags WHERE id=?", [id]);
  if (!row) return false;
  await dbRun("DELETE FROM tags WHERE id=?", [id]);
  await logActivity("deleted", "tag", id, row.name);
  return true;
}
const ALLOWED = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
const MAX_SIZE = 5 * 1024 * 1024;
function r2Bucket() {
  const bucket = cloudflareEnv()?.MEDIA;
  return bucket ?? null;
}
async function listMedia() {
  return dbAll("SELECT * FROM media ORDER BY id DESC");
}
async function saveMedia(file, alt = "") {
  if (!ALLOWED.has(file.type)) throw new Error("Formato não suportado. Use PNG, JPG, WEBP ou GIF.");
  if (file.size > MAX_SIZE) throw new Error("Imagem demasiado grande (máximo 5 MB).");
  const ext = extname(file.name).toLowerCase() || ".bin";
  const filename = `${Date.now()}-${randomBytes(6).toString("hex")}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const bucket = r2Bucket();
  if (bucket) {
    await bucket.put(filename, buffer, { httpMetadata: { contentType: file.type } });
  } else {
    writeFileSync(join(uploadsDir, filename), buffer);
  }
  const result = await dbRun("INSERT INTO media (filename, original_name, mime, size, alt) VALUES (?, ?, ?, ?, ?)", [
    filename,
    file.name,
    file.type,
    file.size,
    alt
  ]);
  const id = result.lastInsertRowid;
  await logActivity("uploaded", "media", id, file.name);
  return await dbFirst("SELECT * FROM media WHERE id=?", [id]);
}
async function deleteMedia(id) {
  const row = await dbFirst("SELECT * FROM media WHERE id=?", [id]);
  if (!row) return false;
  const bucket = r2Bucket();
  if (bucket) {
    await bucket.delete(row.filename);
  } else {
    const file = join(uploadsDir, row.filename);
    if (existsSync(file)) unlinkSync(file);
  }
  await dbRun("DELETE FROM media WHERE id=?", [id]);
  await logActivity("deleted", "media", id, row.original_name);
  return true;
}
async function getMediaFile(filename) {
  const bucket = r2Bucket();
  if (bucket) {
    const object = await bucket.get(filename);
    if (!object) return null;
    return {
      body: object.body,
      contentType: object.httpMetadata?.contentType ?? "application/octet-stream",
      size: object.size
    };
  }
  const file = join(uploadsDir, filename);
  if (!existsSync(file)) return null;
  const bytes = readFileSync(file);
  return { body: new Uint8Array(bytes), contentType: "application/octet-stream" };
}
async function listApiTokens() {
  return dbAll("SELECT id, name, last_used_at, created_at FROM api_tokens ORDER BY id DESC");
}
async function createAgentToken(name) {
  const token = createApiToken();
  const result = await dbRun("INSERT INTO api_tokens (name, token_hash) VALUES (?, ?)", [
    name,
    hashApiToken(token)
  ]);
  const id = result.lastInsertRowid;
  await logActivity("created", "api_token", id, name);
  return { token, id };
}
async function revokeAgentToken(id) {
  const row = await dbFirst("SELECT name FROM api_tokens WHERE id=?", [id]);
  if (!row) return false;
  await dbRun("DELETE FROM api_tokens WHERE id=?", [id]);
  await logActivity("revoked", "api_token", id, row.name);
  return true;
}
async function verifyAgentToken(token) {
  if (!token?.startsWith("vtek_")) return false;
  const hash = hashApiToken(token);
  const row = await dbFirst("SELECT id FROM api_tokens WHERE token_hash=?", [hash]);
  if (!row) return false;
  await dbRun("UPDATE api_tokens SET last_used_at = ? WHERE id = ?", [(/* @__PURE__ */ new Date()).toISOString(), row.id]);
  return true;
}
function contactRecipient() {
  return env("CONTACT_TO") ?? "geral@vatek.co.mz";
}
function validateContact(input) {
  if (!input.name?.trim() || input.name.trim().length < 2) return "Indique o seu nome.";
  if (!input.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) return "Indique um email válido.";
  if (!input.message?.trim() || input.message.trim().length < 10) return "Escreva uma mensagem com pelo menos 10 caracteres.";
  if (input.message.length > 5e3) return "A mensagem é demasiado longa (máximo 5000 caracteres).";
  return null;
}
async function saveContactMessage(input) {
  const recent = await dbFirst(
    "SELECT COUNT(*) AS n FROM contact_messages WHERE email = ? AND created_at >= datetime('now', '-2 minutes')",
    [input.email.trim()]
  );
  if ((recent?.n ?? 0) >= 3) throw new Error("Demasiadas mensagens seguidas. Tente novamente dentro de alguns minutos.");
  const result = await dbRun(
    "INSERT INTO contact_messages (name, email, phone, company, service, message) VALUES (?, ?, ?, ?, ?, ?)",
    [
      input.name.trim(),
      input.email.trim(),
      input.phone?.trim() ?? "",
      input.company?.trim() ?? "",
      input.service?.trim() ?? "",
      input.message.trim()
    ]
  );
  const id = result.lastInsertRowid;
  await logActivity("received", "contact", id, `${input.name} <${input.email}>`, "website");
  return await dbFirst("SELECT * FROM contact_messages WHERE id = ?", [id]);
}
async function deliverContactMessage(row) {
  const smtpHost = env("SMTP_HOST");
  const apiKey = env("RESEND_API_KEY");
  if (!smtpHost && !apiKey) {
    const error = "Serviço de email não configurado (falta SMTP_HOST ou RESEND_API_KEY). Mensagem guardada no painel.";
    await dbRun("UPDATE contact_messages SET delivery_error = ? WHERE id = ?", [error, row.id]);
    return { delivered: false, error };
  }
  const from = env("CONTACT_FROM") ?? (smtpHost ? `VATEK Website <${env("SMTP_USER") ?? "geral@vatek.co.mz"}>` : "VATEK Website <onboarding@resend.dev>");
  const text = [
    `Nova mensagem do website VATEK`,
    ``,
    `Nome: ${row.name}`,
    `Email: ${row.email}`,
    `Telefone: ${row.phone || "-"}`,
    `Empresa: ${row.company || "-"}`,
    `Serviço: ${row.service || "-"}`,
    ``,
    row.message
  ].join("\n");
  const subject = `[Website VATEK] ${row.service || "Contacto"} - ${row.name}`;
  try {
    if (smtpHost) {
      const pass = await readSecret("SMTP_PASS", "SMTP_PASS_FILE");
      if (!pass) throw new Error("Palavra-passe SMTP não configurada.");
      const { createTransport } = await import("../_libs/nodemailer.mjs");
      const transport = createTransport({
        host: smtpHost,
        port: Number(env("SMTP_PORT") ?? 587),
        secure: (env("SMTP_SECURE") ?? "false") === "true",
        auth: { user: env("SMTP_USER") ?? "geral@vatek.co.mz", pass }
      });
      await transport.sendMail({
        from,
        to: contactRecipient(),
        replyTo: row.email,
        subject,
        text
      });
    } else {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          from,
          to: [contactRecipient()],
          reply_to: row.email,
          subject,
          text
        })
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 300);
        throw new Error(`Resend HTTP ${response.status}: ${detail}`);
      }
    }
    await dbRun("UPDATE contact_messages SET delivered_at = ?, delivery_error = NULL WHERE id = ?", [
      (/* @__PURE__ */ new Date()).toISOString(),
      row.id
    ]);
    return { delivered: true, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha ao enviar email.";
    await dbRun("UPDATE contact_messages SET delivery_error = ? WHERE id = ?", [message, row.id]);
    return { delivered: false, error: message };
  }
}
async function readSecret(directName, fileName) {
  const direct = env(directName);
  if (direct) return direct;
  const file = env(fileName);
  if (!file) return void 0;
  const { readFileSync: readFileSync2 } = await import("node:fs");
  return readFileSync2(file, "utf8").trim();
}
async function listContactMessages() {
  return dbAll("SELECT * FROM contact_messages ORDER BY id DESC LIMIT 200");
}
async function setContactMessageStatus(id, status) {
  const result = await dbRun("UPDATE contact_messages SET status = ? WHERE id = ?", [status, id]);
  return result.changes > 0;
}
async function deleteContactMessage(id) {
  const result = await dbRun("DELETE FROM contact_messages WHERE id = ?", [id]);
  return result.changes > 0;
}
export {
  deleteMedia as A,
  getSetting as B,
  setSetting as C,
  listApiTokens as D,
  createAgentToken as E,
  revokeAgentToken as F,
  slugify as G,
  listPublished as H,
  getPublishedBySlug as I,
  incrementViews as J,
  listRelated as K,
  listContactMessages as L,
  setContactMessageStatus as M,
  deleteContactMessage as N,
  allow as O,
  validateContact as P,
  saveContactMessage as Q,
  deliverContactMessage as R,
  getMediaFile as S,
  verifyAgentToken as T,
  recordFailure as a,
  reset as b,
  createSessionToken as c,
  dbFirst as d,
  readSessionToken as e,
  dbRun as f,
  publishDueArticles as g,
  listArticles as h,
  getStats as i,
  listActivity as j,
  getArticle as k,
  logActivity as l,
  setArticleStatus as m,
  deleteArticle as n,
  listCategories as o,
  purgeActivity as p,
  saveCategory as q,
  retryAfterMs as r,
  saveArticle as s,
  deleteCategory as t,
  listTags as u,
  verifyPassword as v,
  saveTag as w,
  deleteTag as x,
  listMedia as y,
  saveMedia as z
};
