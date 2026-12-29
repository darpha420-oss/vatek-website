import { createFileRoute } from "@tanstack/react-router";
import {
  deliverContactMessage,
  saveContactMessage,
  validateContact,
  type ContactInput,
} from "@/server/cms/contact";
import { allow, retryAfterMs } from "@/server/cms/ratelimit";
import { securityHeaders } from "@/server/security-headers";

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...securityHeaders(false) },
  });
}

/** 5 mensagens por hora e por IP (além do limite por email já existente). */
const CONTACT_MAX_PER_IP = 5;
const CONTACT_WINDOW_MS = 60 * 60_000;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("cf-connecting-ip") ?? "local";
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown>;
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return json({ ok: false, error: "Pedido inválido." }, 400);
        }

        // Honeypot: bots fill hidden fields, people do not.
        if (String(body.website ?? "").trim()) return json({ ok: true, delivered: false });

        const ip = clientIp(request);
        const waitMs = await retryAfterMs(`contact:${ip}`);
        if (!(await allow(`contact:${ip}`, CONTACT_MAX_PER_IP, CONTACT_WINDOW_MS))) {
          const waitMin = Math.ceil((waitMs || CONTACT_WINDOW_MS) / 60000) || 60;
          return json(
            { ok: false, error: `Demasiados pedidos. Tente novamente dentro de ${waitMin} minutos.` },
            429,
          );
        }

        const input: ContactInput = {
          name: String(body.name ?? ""),
          email: String(body.email ?? ""),
          phone: String(body.phone ?? ""),
          company: String(body.company ?? ""),
          service: String(body.service ?? ""),
          message: String(body.message ?? ""),
        };

        const error = validateContact(input);
        if (error) return json({ ok: false, error }, 400);

        try {
          const row = await saveContactMessage(input);
          const delivery = await deliverContactMessage(row);
          return json({ ok: true, delivered: delivery.delivered, id: row.id });
        } catch (err) {
          // Mensagens de limitação são nossas e seguras para o cliente.
          if (err instanceof Error && err.message.startsWith("Demasiadas")) {
            return json({ ok: false, error: err.message }, 429);
          }
          // Detalhe técnico fica apenas no registo interno, nunca no cliente.
          console.error("[contact] falha ao processar mensagem:", err);
          return json(
            { ok: false, error: "Não foi possível processar a mensagem. Tente novamente." },
            500,
          );
        }
      },
    },
  },
});
