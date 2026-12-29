/**
 * Rate limiting persistente (D1 em produção, SQLite local em desenvolvimento).
 *
 * Os contadores ficam numa tabela (`rate_limits`) para funcionarem em várias
 * instâncias do Worker, onde a memória de cada isolate não é partilhada.
 */
import { dbFirst, dbRun } from "./db";

interface RateLimitRow {
  hits: string;
  locked_until: number;
}

let lastSweep = 0;
function sweep(now: number) {
  if (now - lastSweep < 10 * 60 * 1000) return;
  lastSweep = now;
  void dbRun("DELETE FROM rate_limits WHERE locked_until < ? AND locked_until > 0", [now - 3_600_000]).catch(
    () => undefined,
  );
}

async function readBucket(key: string): Promise<{ hits: number[]; lockedUntil: number }> {
  const row = await dbFirst<RateLimitRow>("SELECT hits, locked_until FROM rate_limits WHERE key = ?", [key]);
  if (!row) return { hits: [], lockedUntil: 0 };
  try {
    const parsed = JSON.parse(row.hits) as unknown;
    return {
      hits: Array.isArray(parsed) ? parsed.filter((t): t is number => typeof t === "number") : [],
      lockedUntil: Number(row.locked_until) || 0,
    };
  } catch {
    return { hits: [], lockedUntil: Number(row.locked_until) || 0 };
  }
}

async function writeBucket(key: string, hits: number[], lockedUntil: number): Promise<void> {
  await dbRun(
    "INSERT INTO rate_limits (key, hits, locked_until) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET hits = excluded.hits, locked_until = excluded.locked_until",
    [key, JSON.stringify(hits), lockedUntil],
  );
}

/** true se o pedido é permitido; false se excedeu o limite ou está em bloqueio. Regista a tentativa. */
export async function allow(
  key: string,
  max: number,
  windowMs: number,
  lockMs = 0,
  now = Date.now(),
): Promise<boolean> {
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

/** Conta uma falha e aplica bloqueio após `max` falhas em `windowMs`. true se ainda não bloqueado. */
export async function recordFailure(
  key: string,
  max: number,
  windowMs: number,
  lockMs: number,
  now = Date.now(),
): Promise<boolean> {
  sweep(now);
  const bucket = await readBucket(key);
  const hits = bucket.hits.filter((t) => t > now - windowMs);
  hits.push(now);
  const lockedUntil = hits.length >= max ? now + lockMs : bucket.lockedUntil;
  await writeBucket(key, hits, lockedUntil);
  return lockedUntil <= now;
}

/** Limpa o histórico de sucesso (ex.: login correto depois de falhas). */
export async function reset(key: string): Promise<void> {
  await dbRun("DELETE FROM rate_limits WHERE key = ?", [key]);
}

/** Milissegundos restantes de bloqueio, para mensagens ao utilizador. */
export async function retryAfterMs(key: string, now = Date.now()): Promise<number> {
  const bucket = await readBucket(key);
  return Math.max(0, bucket.lockedUntil - now);
}
