import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("data/cms.db");
db.exec(`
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
)`);
console.log("tabela contact_messages pronta");
db.close();
