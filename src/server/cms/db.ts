import { adminBootstrapPassword, cloudflareEnv, dbPath } from "./config";
import { hashPassword } from "./auth";
import { seedEditorialArticles } from "./editorial";

/** Resultado de uma escrita SQL (compatível com D1 e node:sqlite). */
export interface RunResult {
  changes: number;
  lastInsertRowid: number;
}

/**
 * Interface mínima de acesso à base de dados usada pelo CMS.
 * Em produção (Cloudflare Worker) é suportada por D1; em desenvolvimento por
 * `node:sqlite` no ficheiro local. Todas as operações são assíncronas para que
 * o mesmo código sirva os dois motores.
 */
export interface SqlDriver {
  first<T>(sql: string, params?: unknown[]): Promise<T | undefined>;
  all<T>(sql: string, params?: unknown[]): Promise<T[]>;
  run(sql: string, params?: unknown[]): Promise<RunResult>;
  exec(sql: string): Promise<void>;
}

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta?: { changes?: number; last_row_id?: number } }>;
}

interface D1DatabaseLike {
  prepare(sql: string): D1PreparedStatementLike;
  exec(sql: string): Promise<unknown>;
}

type SqlValue = string | number | null | ArrayBuffer;

function normalizeParams(params: unknown[] = []): SqlValue[] {
  return params.map((value) => {
    if (value === undefined) return null;
    if (typeof value === "boolean") return value ? 1 : 0;
    return value as SqlValue;
  });
}

function createD1Driver(d1: D1DatabaseLike): SqlDriver {
  const bind = (sql: string, params?: unknown[]) => {
    const stmt = d1.prepare(sql);
    const values = normalizeParams(params);
    return values.length ? stmt.bind(...values) : stmt;
  };
  return {
    async first<T>(sql: string, params?: unknown[]): Promise<T | undefined> {
      const row = await bind(sql, params).first<T>();
      return row ?? undefined;
    },
    async all<T>(sql: string, params?: unknown[]): Promise<T[]> {
      const result = await bind(sql, params).all<T>();
      return result.results ?? [];
    },
    async run(sql: string, params?: unknown[]): Promise<RunResult> {
      const result = await bind(sql, params).run();
      return {
        changes: Number(result.meta?.changes ?? 0),
        lastInsertRowid: Number(result.meta?.last_row_id ?? 0),
      };
    },
    async exec(sql: string): Promise<void> {
      await d1.exec(sql);
    },
  };
}

async function createNodeDriver(): Promise<SqlDriver> {
  // Especificador em variável + @vite-ignore para o bundle do Worker não tentar
  // resolver `node:sqlite` (não existe no runtime da Cloudflare). Este ramo só
  // corre em Node (dev local / scripts).
  const sqliteSpecifier = "node:" + "sqlite";
  const sqlite = (await import(/* @vite-ignore */ sqliteSpecifier)) as {
    DatabaseSync: new (path: string) => {
      exec(sql: string): void;
      prepare(sql: string): {
        get(...params: SqlValue[]): unknown;
        all(...params: SqlValue[]): unknown[];
        run(...params: SqlValue[]): { changes?: number | bigint; lastInsertRowid?: number | bigint };
      };
    };
  };
  const db = new sqlite.DatabaseSync(dbPath);
  db.exec(SCHEMA_NODE);
  return {
    async first<T>(sql: string, params?: unknown[]): Promise<T | undefined> {
      const row = db.prepare(sql).get(...normalizeParams(params)) as T | undefined;
      return row ?? undefined;
    },
    async all<T>(sql: string, params?: unknown[]): Promise<T[]> {
      return db.prepare(sql).all(...normalizeParams(params)) as T[];
    },
    async run(sql: string, params?: unknown[]): Promise<RunResult> {
      const result = db.prepare(sql).run(...normalizeParams(params));
      return {
        changes: Number(result.changes ?? 0),
        lastInsertRowid: Number(result.lastInsertRowid ?? 0),
      };
    },
    async exec(sql: string): Promise<void> {
      db.exec(sql);
    },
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

const SCHEMA_NODE = `PRAGMA journal_mode = WAL;\nPRAGMA foreign_keys = ON;\n${SCHEMA_TABLES}`;

// O `exec()` do D1 separa por linhas e falha com CREATE TABLE multi-linha;
// por isso o esquema é executado instrução a instrução (funciona em D1 e SQLite).
const SCHEMA_STATEMENTS = SCHEMA_TABLES.split(";")
  .map((statement) => statement.trim())
  .filter(Boolean);

const DEFAULT_CATEGORIES: Array<[string, string, string]> = [
  ["Cibersegurança", "ciberseguranca", "Proteção de empresas, redes e dados."],
  ["Consultoria IT", "consultoria-it", "Estratégia tecnológica e transformação digital."],
  ["Redes", "redes", "Infraestrutura de rede, Wi-Fi e conectividade."],
  ["Cloud", "cloud", "Cloud computing, backups e continuidade de serviço."],
  ["Infraestrutura", "infraestrutura", "Servidores, suporte e sistemas empresariais."],
  ["Transformação Digital", "transformacao-digital", "Automação, IA e processos digitais."],
  ["Websites", "websites", "Criação de websites e presença digital."],
];

async function ensureColumn(driver: SqlDriver, table: string, column: string, definition: string) {
  try {
    await driver.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/duplicate column|already exists/i.test(message)) throw error;
  }
}

async function seed(driver: SqlDriver) {
  const bootstrapPassword = adminBootstrapPassword();
  const userCount = await driver.first<{ n: number }>("SELECT COUNT(*) AS n FROM users");
  if ((userCount?.n ?? 0) === 0 && bootstrapPassword) {
    await driver.run("INSERT INTO users (username, password_hash) VALUES (?, ?)", [
      "admin",
      hashPassword(bootstrapPassword),
    ]);
  }

  const catCount = await driver.first<{ n: number }>("SELECT COUNT(*) AS n FROM categories");
  if ((catCount?.n ?? 0) === 0) {
    for (const [name, slug, description] of DEFAULT_CATEGORIES) {
      await driver.run("INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)", [
        name,
        slug,
        description,
      ]);
    }
  }

  const defaults: Record<string, string> = {
    site_name: "VATEK",
    agent_tone: "Profissional, direto e técnico, em português de Moçambique.",
    agent_keywords:
      "cibersegurança Moçambique, empresa de TI Maputo, criação de websites Moçambique, transformação digital",
    approval_mode: "manual",
    auto_publish: "false",
    agent_rules:
      "Não inventar clientes, testemunhos, projetos, estatísticas ou serviços. Usar apenas factos documentados. Ligar sempre aos serviços reais da VATEK.",
  };
  for (const [key, value] of Object.entries(defaults)) {
    await driver.run("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)", [key, value]);
  }

  const articleCount = await driver.first<{ n: number }>("SELECT COUNT(*) AS n FROM articles");
  if ((articleCount?.n ?? 0) === 0) {
    const category = await driver.first<{ id: number }>("SELECT id FROM categories WHERE slug = ?", [
      "ciberseguranca",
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
      new Date().toISOString(),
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
      null,
    ]);
  }
}

async function initialize(driver: SqlDriver) {
  for (const statement of SCHEMA_STATEMENTS) await driver.run(statement);
  // Migrações leves para bases criadas por versões anteriores.
  await ensureColumn(driver, "articles", "featured", "INTEGER NOT NULL DEFAULT 0");
  await ensureColumn(driver, "users", "session_version", "INTEGER NOT NULL DEFAULT 0");
  await seed(driver);
  // Conteúdo editorial oficial do blog (idempotente e versionado).
  await seedEditorialArticles(driver);
}

let driverPromise: Promise<SqlDriver> | null = null;

export function getDb(): Promise<SqlDriver> {
  if (!driverPromise) {
    driverPromise = (async () => {
      const cf = cloudflareEnv();
      const d1 = cf?.DB as D1DatabaseLike | undefined;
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

export async function dbFirst<T>(sql: string, params: unknown[] = []): Promise<T | undefined> {
  return (await getDb()).first<T>(sql, params);
}

export async function dbAll<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  return (await getDb()).all<T>(sql, params);
}

export async function dbRun(sql: string, params: unknown[] = []): Promise<RunResult> {
  return (await getDb()).run(sql, params);
}

/** Remove registos de atividade com mais de `days` dias (chamado no arranque de sessões). */
export async function purgeActivity(days = 90): Promise<number> {
  const result = await dbRun("DELETE FROM activity WHERE created_at < datetime('now', ?)", [`-${days} days`]);
  return result.changes;
}

export async function getSetting(key: string): Promise<string | null> {
  const row = await dbFirst<{ value: string }>("SELECT value FROM settings WHERE key = ?", [key]);
  return row?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  await dbRun(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    [key, value],
  );
}

export async function logActivity(
  action: string,
  entity: string,
  entityId: number | null,
  detail: string,
  actor = "admin",
): Promise<void> {
  await dbRun("INSERT INTO activity (action, entity, entity_id, detail, actor) VALUES (?, ?, ?, ?, ?)", [
    action,
    entity,
    entityId,
    detail,
    actor,
  ]);
}
