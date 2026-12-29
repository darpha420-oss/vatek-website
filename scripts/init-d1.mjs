import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfgPath = join(root, "wrangler.jsonc");
const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
const db = cfg.d1_databases?.find((entry) => entry.binding === "DB");

if (!db?.database_name) {
  throw new Error("[init-d1] Missing the DB D1 binding in wrangler.jsonc.");
}

if (
  db.database_id !== "00000000-0000-0000-0000-000000000000" &&
  /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(db.database_id ?? "")
) {
  console.log(`[init-d1] Using D1 database '${db.database_name}' (${db.database_id}).`);
  process.exit(0);
}

const created = execSync(`npx wrangler d1 create ${db.database_name}`, {
  cwd: root,
  encoding: "utf8",
  stdio: ["ignore", "pipe", "pipe"],
});
const match = created.match(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/i);

if (!match) {
  throw new Error(`[init-d1] Could not find the new database ID in Wrangler output:\n${created}`);
}

db.database_id = match[0];
writeFileSync(cfgPath, `${JSON.stringify(cfg, null, 2)}\n`);
console.log(`[init-d1] Created D1 database '${db.database_name}' (${db.database_id}).`);
