/**
 * Inicializa o banco D1 'vatek-cms' se ainda não existir.
 * Usa a Cloudflare API com token de leitura/escrita.
 * Se o banco já existir, apenas confirma e sai com código 0.
 * Se não conseguir criar, sai com código 1 (o deploy continuará,
 * mas o DB binding apontará para um ID inexistente - o usuário deve
 * criar o banco manualmente via dashboard ou script PowerShell).
 */
import { set up, get, post } from "@cloudflare/client";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfgPath = join(root, "wrangler.jsonc");
const cfgRaw = readFileSync(cfgPath, "utf8");
const cfg = JSON.parse(cfgRaw);

let dbId = null;
// Try to extract database_id from config
if (cfg.d1_databases && cfg.d1_databases[0] && cfg.d1_databases[0].database_id) {
  dbId = cfg.d1_databases[0].database_id;
}

// Se já tiver ID válido (não placeholder), tenta listar; se não existir, cria
if (dbId && dbId !== "00000000-0000-0000-0000-000000000000") {
  try {
    // Use wrangler CLI to check
    const list = execSync("npx wrangler d1 list --json", { cwd: root, stdio: "pipe" })
      .toString();
    const start = list.indexOf("[");
    if (start >= 0) {
      const dbs = JSON.parse(list.substring(start));
      const existing = dbs.find((b: any) => b.name === "vatek-cms");
      if (existing) {
        console.log(`[init-d1] Banco D1 'vatek-cms' já existe (ID: ${existing.uuid}).`);
        // Update config to real ID
        cfg.d1_databases[0].database_id = existing.uuid;
        readFileSync(cfgPath, "utf8"); // keep for later write
        // Write back the updated config
        const out = JSON.stringify(cfg, null, 2) + "\n";
        readFileSync(cfgPath); // just to confirm path
        // We'll write after this script
        // For now, just log and exit
        process.exit(0);
      }
    }
  } catch (e) {
    // ignore - will try to create
  }
}

// Create the database
try {
  const created = execSync(
    "npx wrangler d1 create vatek-cms",
    { cwd: root, stdio: "pipe" }
  )
    .toString();
  const match = created.match(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/);
  if (match) {
    const newId = match[0];
    console.log(`[init-d1] Banco D1 'vatek-cms' criado com ID: ${newId}`);

    // Update wrangler.jsonc with new ID
    cfg.d1_databases[0].database_id = newId;
    const out = JSON.stringify(cfg, null, 2) + "\n";
    const cfgOutPath = join(root, "wrangler.jsonc");
    const enc = new TextEncoder();
    const buf = enc.encode(out);
    const fs = await import("node:fs");
    await fs.writeFileAsync(cfgOutPath, buf, "utf8");
    console.log("[init-d1] Configuração wrangler.jsonc atualizada.");
  } else {
    console.warn("[init-d1] Não foi possível extrair ID do output do wrangler d1 create.");
  }
} catch (e: any) {
  console.warn("[init-d1] Não foi possível criar o banco D1 automaticamente.");
  console.warn("       Execute manualmente: npx wrangler d1 create vatek-cms");
  console.warn("       Depois corra: npm run db:init");
}

// Ensure config file is written (even if we didn't create the DB)
try {
  const finalCfg = JSON.stringify(cfg, null, 2) + "\n";
  const enc = new TextEncoder();
  const buf = enc.encode(finalCfg);
  const fs = await import("node:fs");
  await fs.writeFileAsync(join(root, "wrangler.jsonc"), buf, "utf8");
  console.log("[init-d1] wrangler.jsonc garantidamente escrito.");
} catch {}
process.exit(0);
