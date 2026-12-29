import { dbAll, dbFirst, dbRun, logActivity } from "./db";
import { createApiToken, hashApiToken } from "./auth";

export interface ApiTokenRow {
  id: number;
  name: string;
  last_used_at: string | null;
  created_at: string;
}

export async function listApiTokens(): Promise<ApiTokenRow[]> {
  return dbAll<ApiTokenRow>("SELECT id, name, last_used_at, created_at FROM api_tokens ORDER BY id DESC");
}

export async function createAgentToken(name: string): Promise<{ token: string; id: number }> {
  const token = createApiToken();
  const result = await dbRun("INSERT INTO api_tokens (name, token_hash) VALUES (?, ?)", [
    name,
    hashApiToken(token),
  ]);
  const id = result.lastInsertRowid;
  await logActivity("created", "api_token", id, name);
  return { token, id };
}

export async function revokeAgentToken(id: number): Promise<boolean> {
  const row = await dbFirst<{ name: string }>("SELECT name FROM api_tokens WHERE id=?", [id]);
  if (!row) return false;
  await dbRun("DELETE FROM api_tokens WHERE id=?", [id]);
  await logActivity("revoked", "api_token", id, row.name);
  return true;
}

export async function verifyAgentToken(token: string | undefined): Promise<boolean> {
  if (!token?.startsWith("vtek_")) return false;
  const hash = hashApiToken(token);
  const row = await dbFirst<{ id: number }>("SELECT id FROM api_tokens WHERE token_hash=?", [hash]);
  if (!row) return false;
  await dbRun("UPDATE api_tokens SET last_used_at = ? WHERE id = ?", [new Date().toISOString(), row.id]);
  return true;
}
