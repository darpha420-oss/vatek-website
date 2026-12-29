import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomBytes } from "node:crypto";

const root = process.cwd();

export const dataDir = join(root, "data");
export const uploadsDir = join(dataDir, "uploads");
export const dbPath = join(dataDir, "cms.db");

/**
 * Bindings da Cloudflare injetados pelo Nitro no runtime do Worker
 * (`globalThis.__env__`). Em desenvolvimento local (Node) não existe.
 */
export interface CloudflareBindings {
  DB?: unknown;
  MEDIA?: unknown;
  [name: string]: unknown;
}

export function cloudflareEnv(): CloudflareBindings | null {
  const bindings = (globalThis as { __env__?: CloudflareBindings }).__env__;
  if (bindings && (bindings.DB || bindings.MEDIA)) return bindings;
  return null;
}

export function isCloudRuntime(): boolean {
  return cloudflareEnv() !== null;
}

// Ambiente local/dev cria as pastas; num Worker da Cloudflare o disco é
// só-leitura e os dados vivem em D1 (base de dados) e R2 (ficheiros).
try {
  mkdirSync(uploadsDir, { recursive: true });
} catch {
  /* sem permissão de escrita (ex.: Cloudflare Workers) — ignora */
}

/** Reads a config value from Cloudflare bindings/vars, process env or Vite's server-side env. */
export function env(name: string): string | undefined {
  const binding = cloudflareEnv()?.[name];
  if (typeof binding === "string" && binding) return binding;
  const fromProcess = process.env[name];
  if (fromProcess) return fromProcess;
  try {
    const viteEnv = (import.meta as unknown as { env?: Record<string, string> }).env;
    return viteEnv?.[name];
  } catch {
    return undefined;
  }
}

export function sessionSecret(): string {
  const fromEnv = env("CMS_SESSION_SECRET");
  if (fromEnv) return fromEnv;
  if (isCloudRuntime()) {
    throw new Error("CMS_SESSION_SECRET não configurado no Worker. Defina o segredo nas variáveis da Cloudflare.");
  }
  const file = join(dataDir, "session.secret");
  if (!existsSync(file)) writeFileSync(file, randomBytes(32).toString("hex"), "utf8");
  return readFileSync(file, "utf8").trim();
}

/**
 * Password inicial do admin. Devolve `null` quando não há valor configurado num
 * ambiente sem disco (Worker): nesse caso não cria utilizador até o segredo
 * `CMS_ADMIN_PASSWORD` ser definido nas variáveis da Cloudflare.
 */
export function adminBootstrapPassword(): string | null {
  const fromEnv = env("CMS_ADMIN_PASSWORD");
  if (fromEnv) return fromEnv;
  if (isCloudRuntime()) {
    console.warn(
      "[VATEK CMS] CMS_ADMIN_PASSWORD não definido no Worker: o utilizador admin não será criado até configurar o segredo.",
    );
    return null;
  }
  // Compatibilidade: ficheiro legado de instalações anteriores (só leitura).
  const file = join(dataDir, "admin-password.txt");
  if (existsSync(file)) return readFileSync(file, "utf8").trim();
  // Novas instalações: gera e mostra uma vez no arranque; nunca persiste em claro.
  const generated = randomBytes(12).toString("base64url");
  console.warn(
    "[VATEK CMS] Password inicial do admin (mostrada apenas esta vez, não é guardada em ficheiro):",
    generated,
  );
  return generated;
}
