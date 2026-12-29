import { dbAll, dbFirst, dbRun, logActivity } from "./db";
import { env } from "./config";

export interface ContactInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}

export interface ContactRow {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  status: string;
  delivered_at: string | null;
  delivery_error: string | null;
  created_at: string;
}

export function contactRecipient(): string {
  return env("CONTACT_TO") ?? "geral@vatek.co.mz";
}

export function validateContact(input: Partial<ContactInput>): string | null {
  if (!input.name?.trim() || input.name.trim().length < 2) return "Indique o seu nome.";
  if (!input.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) return "Indique um email válido.";
  if (!input.message?.trim() || input.message.trim().length < 10) return "Escreva uma mensagem com pelo menos 10 caracteres.";
  if (input.message.length > 5000) return "A mensagem é demasiado longa (máximo 5000 caracteres).";
  return null;
}

export async function saveContactMessage(input: ContactInput): Promise<ContactRow> {
  const recent = await dbFirst<{ n: number }>(
    "SELECT COUNT(*) AS n FROM contact_messages WHERE email = ? AND created_at >= datetime('now', '-2 minutes')",
    [input.email.trim()],
  );
  if ((recent?.n ?? 0) >= 3) throw new Error("Demasiadas mensagens seguidas. Tente novamente dentro de alguns minutos.");

  const result = await dbRun(
    "INSERT INTO contact_messages (name, email, phone, company, service, message) VALUES (?, ?, ?, ?, ?, ?)",
    [
      input.name.trim(),
      input.email.trim(),
      input.phone?.trim() ?? "",
      input.company?.trim() ?? "",
      input.service?.trim() ?? "",
      input.message.trim(),
    ],
  );
  const id = result.lastInsertRowid;
  await logActivity("received", "contact", id, `${input.name} <${input.email}>`, "website");
  return (await dbFirst<ContactRow>("SELECT * FROM contact_messages WHERE id = ?", [id]))!;
}

/** Sends the message through SMTP when configured, then Resend; otherwise it stays saved for the panel. */
export async function deliverContactMessage(row: ContactRow): Promise<{ delivered: boolean; error: string | null }> {
  const smtpHost = env("SMTP_HOST");
  const apiKey = env("RESEND_API_KEY");
  if (!smtpHost && !apiKey) {
    const error = "Serviço de email não configurado (falta SMTP_HOST ou RESEND_API_KEY). Mensagem guardada no painel.";
    await dbRun("UPDATE contact_messages SET delivery_error = ? WHERE id = ?", [error, row.id]);
    return { delivered: false, error };
  }

  const from = env("CONTACT_FROM") ?? (smtpHost ? `VATEK Website <${env("SMTP_USER") ?? "geral@vatek.co.mz"}>` : "VATEK Website <onboarding@resend.dev>");
  const text = [
    `Nova mensagem do website VATEK`,
    ``,
    `Nome: ${row.name}`,
    `Email: ${row.email}`,
    `Telefone: ${row.phone || "-"}`,
    `Empresa: ${row.company || "-"}`,
    `Serviço: ${row.service || "-"}`,
    ``,
    row.message,
  ].join("\n");
  const subject = `[Website VATEK] ${row.service || "Contacto"} - ${row.name}`;

  try {
    if (smtpHost) {
      const pass = await readSecret("SMTP_PASS", "SMTP_PASS_FILE");
      if (!pass) throw new Error("Palavra-passe SMTP não configurada.");
      const { createTransport } = await import("nodemailer");
      const transport = createTransport({
        host: smtpHost,
        port: Number(env("SMTP_PORT") ?? 587),
        secure: (env("SMTP_SECURE") ?? "false") === "true",
        auth: { user: env("SMTP_USER") ?? "geral@vatek.co.mz", pass },
      });
      await transport.sendMail({
        from,
        to: contactRecipient(),
        replyTo: row.email,
        subject,
        text,
      });
    } else {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          from,
          to: [contactRecipient()],
          reply_to: row.email,
          subject,
          text,
        }),
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 300);
        throw new Error(`Resend HTTP ${response.status}: ${detail}`);
      }
    }
    await dbRun("UPDATE contact_messages SET delivered_at = ?, delivery_error = NULL WHERE id = ?", [
      new Date().toISOString(),
      row.id,
    ]);
    return { delivered: true, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha ao enviar email.";
    await dbRun("UPDATE contact_messages SET delivery_error = ? WHERE id = ?", [message, row.id]);
    return { delivered: false, error: message };
  }
}

async function readSecret(directName: string, fileName: string): Promise<string | undefined> {
  const direct = env(directName);
  if (direct) return direct;
  const file = env(fileName);
  if (!file) return undefined;
  const { readFileSync } = await import("node:fs");
  return readFileSync(file, "utf8").trim();
}

export async function listContactMessages(): Promise<ContactRow[]> {
  return dbAll<ContactRow>("SELECT * FROM contact_messages ORDER BY id DESC LIMIT 200");
}

export async function setContactMessageStatus(
  id: number,
  status: "new" | "read" | "replied" | "archived",
): Promise<boolean> {
  const result = await dbRun("UPDATE contact_messages SET status = ? WHERE id = ?", [status, id]);
  return result.changes > 0;
}

export async function deleteContactMessage(id: number): Promise<boolean> {
  const result = await dbRun("DELETE FROM contact_messages WHERE id = ?", [id]);
  return result.changes > 0;
}
