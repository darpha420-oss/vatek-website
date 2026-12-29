// Integration test for the VATEK AI-CMS agent API and publishing flow.
// Requires the dev server on http://localhost:8080 and the local database.
import { DatabaseSync } from "node:sqlite";
import { createHmac, randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const db = new DatabaseSync(join(root, "data/cms.db"));
const secretFile = join(root, "data/session.secret");
if (!existsSync(secretFile)) writeFileSync(secretFile, randomBytes(32).toString("hex"), "utf8");
const secret = readFileSync(secretFile, "utf8").trim();
const token = `vtek_test_${randomBytes(12).toString("base64url")}`;
const tokenHash = createHmac("sha256", secret).update(token).digest("hex");
db.prepare("INSERT INTO api_tokens (name, token_hash) VALUES (?, ?)").run("smoke-test", tokenHash);

const base = "http://localhost:8080";
const prefix = `Teste AI-CMS ${Date.now()}`;
let pass = 0;
let fail = 0;

function check(name, condition, extra = "") {
  if (condition) {
    pass++;
    console.log(`PASS  ${name}`);
  } else {
    fail++;
    console.log(`FAIL  ${name} ${extra}`);
  }
}

const auth = { authorization: `Bearer ${token}` };
const jsonHeaders = { ...auth, "content-type": "application/json" };

async function agent(method = "GET", payload) {
  const response = await fetch(`${base}/api/agent`, {
    method,
    headers: payload ? jsonHeaders : auth,
    body: payload ? JSON.stringify(payload) : undefined,
  });
  let body = null;
  try {
    body = await response.json();
  } catch {}
  return { status: response.status, body };
}

try {
  let r = await fetch(`${base}/api/agent`);
  check("GET sem token devolve 401", r.status === 401);

  r = await fetch(`${base}/api/agent`, { headers: { authorization: "Bearer vtek_invalido" } });
  check("token inválido devolve 401", r.status === 401);

  const list = await agent();
  check("GET com token válido devolve 200", list.status === 200 && list.body?.ok === true);
  check("GET devolve configurações do agente", typeof list.body?.settings?.tone === "string");

  const created = await agent("POST", { action: "create", title: prefix, content: "## Teste\n\nConteúdo de teste." });
  check("criar artigo devolve sucesso", created.status === 200 && created.body?.ok === true, JSON.stringify(created.body));
  const firstId = created.body?.article?.id;
  const firstSlug = created.body?.article?.slug;
  check("artigo criado como rascunho", created.body?.article?.status === "draft");

  const duplicate = await agent("POST", { action: "create", title: prefix, content: "## Teste 2" });
  check("título repetido gera slug único", duplicate.status === 200 && duplicate.body?.article?.slug !== firstSlug,
    `${duplicate.body?.article?.slug} vs ${firstSlug}`);
  const secondId = duplicate.body?.article?.id;

  const forced = await agent("POST", { action: "publish", id: firstId });
  check("publicar sem aprovação é bloqueado (modo manual)", forced.status === 409, `status ${forced.status}`);

  db.prepare("UPDATE settings SET value = 'auto' WHERE key = 'approval_mode'").run();
  const published = await agent("POST", { action: "publish", id: firstId });
  check("publicar aprovado no modo automático", published.status === 200 && published.body?.article?.status === "published");

  const row = db.prepare("SELECT status, published_at FROM articles WHERE id = ?").get(firstId);
  check("estado publicado gravado na base de dados", row.status === "published" && !!row.published_at);

  const page = await fetch(`${base}/blog/${firstSlug}`);
  const html = await page.text();
  check("artigo publicado visível em /blog/$slug", page.status === 200 && html.includes(prefix));

  const scheduled = await agent("POST", { action: "create", title: `${prefix} agendado`, content: "## Agendado" });
  const thirdId = scheduled.body?.article?.id;
  const past = new Date(Date.now() - 60_000).toISOString();
  const scheduledRes = await agent("POST", { action: "schedule", id: thirdId, scheduled_at: past });
  check("agendar artigo", scheduledRes.status === 200 && scheduledRes.body?.article?.status === "scheduled");
  const scheduler = await agent("POST", { action: "run-scheduler" });
  check("agendador publica artigos vencidos", scheduler.status === 200 && scheduler.body?.published >= 1,
    JSON.stringify(scheduler.body));
  const thirdRow = db.prepare("SELECT status FROM articles WHERE id = ?").get(thirdId);
  check("artigo agendado ficou publicado", thirdRow.status === "published");

  const actions = db.prepare("SELECT COUNT(*) AS n FROM activity WHERE entity = 'article' AND actor = 'agent'").get();
  check("ações do agente registadas no histórico", actions.n >= 3, `n=${actions.n}`);
} finally {
  db.prepare("DELETE FROM articles WHERE title LIKE ?").run(`${prefix}%`);
  db.prepare("DELETE FROM api_tokens WHERE token_hash = ?").run(tokenHash);
  db.prepare("UPDATE settings SET value = 'manual' WHERE key = 'approval_mode'").run();
  db.close();
}

console.log(`\n${pass} passaram, ${fail} falharam`);
process.exit(fail === 0 ? 0 : 1);
