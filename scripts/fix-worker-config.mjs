/**
 * Pos-build: normaliza a configuracao do Worker gerada pelo Nitro para ser
 * portatil entre Windows e Linux (Workers Builds / Cloudflare).
 *
 * O Nitro escreve assets.directory como "..\\public" (separador do Windows) e
 * .wrangler/deploy/config.json com o mesmo problema. Em Linux esse caminho nao
 * resolve e o deploy falha. Aqui usamos sempre barras "/" e mantemos os cabe-
 * calhos de seguranca aplicados por add-security-headers.mjs.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const serverConfigPath = join(root, ".output", "server", "wrangler.json");
const deployConfigPath = join(root, ".wrangler", "deploy", "config.json");

if (existsSync(serverConfigPath)) {
  const cfg = JSON.parse(readFileSync(serverConfigPath, "utf8"));
  cfg.main = "index.mjs";
  if (cfg.assets && typeof cfg.assets.directory === "string") {
    cfg.assets.directory = "../public";
  }
  writeFileSync(serverConfigPath, `${JSON.stringify(cfg, null, 2)}\n`, "utf8");
  console.log("[worker-config] assets.directory normalizado para '../public'.");
}

if (existsSync(deployConfigPath)) {
  const deployCfg = JSON.parse(readFileSync(deployConfigPath, "utf8"));
  if (typeof deployCfg.configPath === "string") {
    deployCfg.configPath = deployCfg.configPath.replace(/\\/g, "/");
  }
  writeFileSync(deployConfigPath, `${JSON.stringify(deployCfg, null, 2)}\n`, "utf8");
  console.log("[worker-config] .wrangler/deploy/config.json normalizado.");
}
