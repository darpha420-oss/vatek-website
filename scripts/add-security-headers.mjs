/**
 * Pós-build: aplica os cabeçalhos de segurança ao Worker de Cloudflare (F-03).
 *
 * O build de produção (preset cloudflare-module) gera .output/server/index.mjs
 * com `export { cloudflareModule as default }`. Este script envolve o handler
 * fetch para injetar os mesmos cabeçalhos usados no dev server e nas rotas de
 * API. Idempotente: pode correr várias vezes sobre o mesmo build.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { securityHeaders } from "../src/server/security-headers.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const entry = join(root, ".output", "server", "index.mjs");

if (!existsSync(entry)) {
  console.error("[security-headers] .output/server/index.mjs não encontrado — corre primeiro o build.");
  process.exit(1);
}

let code = readFileSync(entry, "utf8");

if (code.includes("__vatekSecHeaders")) {
  console.log("[security-headers] já aplicado — nada a fazer.");
  process.exit(0);
}

const headers = securityHeaders(false);
const headerLiteral = JSON.stringify(headers, null, 2);

const patterns = [
  /export\s*\{\s*([A-Za-z_$][\w$]*)\s+as\s+default\s*\}\s*;?\s*$/,
  /export\s+default\s+([A-Za-z_$][\w$]*)\s*;?\s*$/,
];

let handlerName = null;
for (const pattern of patterns) {
  const match = code.match(pattern);
  if (match) {
    handlerName = match[1];
    code = code.slice(0, match.index) + code.slice(match.index).replace(pattern, "");
    break;
  }
}

if (!handlerName) {
  console.warn(
    "[security-headers] não encontrei o export default no entry do Worker — cabeçalhos NÃO aplicados. Verifica o formato do build.",
  );
  process.exit(0);
}

const wrapper = `
/* --- aplicado por scripts/add-security-headers.mjs (idempotente) --- */
const __vatekSecHeaders = ${headerLiteral};
const __vatekOrigHandler = ${handlerName};
const __vatekWrapped = {
  ...__vatekOrigHandler,
  fetch: async (request, env, context) => {
    const res = await __vatekOrigHandler.fetch(request, env, context);
    try {
      const h = new Headers(res.headers);
      for (const [name, value] of Object.entries(__vatekSecHeaders)) {
        if (!h.has(name)) h.set(name, value);
      }
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    } catch {
      return res;
    }
  },
};
export { __vatekWrapped as default };
`;

code = `${code.trimEnd()}\n${wrapper}`;
writeFileSync(entry, code, "utf8");
console.log(`[security-headers] cabeçalhos aplicados ao Worker (wrapper sobre "${handlerName}").`);
