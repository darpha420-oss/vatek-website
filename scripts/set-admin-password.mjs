// Sets the local admin password: node scripts/set-admin-password.mjs "NewPassword"
import { DatabaseSync } from "node:sqlite";
import { randomBytes, scryptSync } from "node:crypto";
import { join } from "node:path";

const password = process.argv[2];
if (!password) {
  console.error("Uso: node scripts/set-admin-password.mjs <password>");
  process.exit(1);
}
const salt = randomBytes(16);
const derived = scryptSync(password, salt, 64);
const hash = `scrypt$${salt.toString("hex")}$${derived.toString("hex")}`;
const db = new DatabaseSync(join(process.cwd(), "data/cms.db"));
db.prepare("UPDATE users SET password_hash = ?, session_version = session_version + 1 WHERE username = 'admin'").run(hash);
db.close();
console.log("Password do admin atualizada (ambiente local). Todas as sessões activas foram revogadas.");
