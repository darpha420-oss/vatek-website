/**
 * Cabeçalhos de segurança HTTP (OWASP Secure Headers / ZAP findings F-03).
 *
 * Dev: relaxado para o Vite dev server funcionar (HMR, ws, unsafe-eval).
 * Produção: lista restritiva; HSTS só quando servido por HTTPS.
 */

export function securityHeaders(dev: boolean): Record<string, string> {
  const csp = [
    "default-src 'self'",
    // TanStack Start emite <script> inline de streaming; sem hash por resposta.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
    // Tailwind + componentes usam style inline (style="...").
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    `connect-src 'self'${dev ? " ws: http://localhost:* http://127.0.0.1:*" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const headers: Record<string, string> = {
    "content-security-policy": csp,
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "strict-origin-when-cross-origin",
    "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
  };
  if (!dev) headers["strict-transport-security"] = "max-age=63072000; includeSubDomains";
  return headers;
}

/** Cabeçalhos extra para respostas de ficheiros servidas diretamente (/media). */
export function mediaSecurityHeaders(): Record<string, string> {
  return {
    "content-security-policy": "default-src 'none'; sandbox",
    "x-content-type-options": "nosniff",
  };
}
