// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";
import { securityHeaders } from "./src/server/security-headers";

/**
 * Cabeçalhos de segurança no dev server (F-03 da auditoria).
 * Em produção, os mesmos cabeçalhos são aplicados pelo wrapper pós-build
 * (scripts/add-security-headers.mjs) ao Worker de Cloudflare e pelas rotas de API.
 */
function securityHeadersPlugin(): Plugin {
  return {
    name: "vatek-security-headers",
    configureServer(server) {
      server.middlewares.use((_req, res, next) => {
        for (const [name, value] of Object.entries(securityHeaders(true))) res.setHeader(name, value);
        next();
      });
    },
  };
}

export default defineConfig({
  vite: {
    plugins: [securityHeadersPlugin()],
  },
});
