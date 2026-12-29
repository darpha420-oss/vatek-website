import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { BrutalButton } from "@/components/BrutalButton";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | VATEK — Solicitar Proposta em Moçambique" },
      {
        name: "description",
        content:
          "Fale com a VATEK. Solicite uma proposta para websites, cibersegurança ou soluções digitais em Moçambique.",
      },
      { property: "og:title", content: "Contacto VATEK" },
      {
        property: "og:description",
        content:
          "Solicite uma proposta personalizada para o seu projeto digital.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [delivered, setDelivered] = useState(false);
  const [error, setError] = useState("");

  return (
    <>
      <section className="border-b-4 border-foreground bg-secondary">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20">
          <SectionHeading
            eyebrow="Contacto"
            title={<>Vamos <span className="bg-[var(--cyan-neo)] px-2 brutal-border-thick inline-block">conversar</span></>}
            description="Conte-nos o seu projeto. Respondemos em até 24 horas com uma proposta personalizada."
          />
        </div>
      </section>

      <section className="border-b-4 border-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <ContactInfo icon={Mail} title="Email" value="geral@vatek.co.mz" href="mailto:geral@vatek.co.mz" color="bg-[var(--cyan-neo)]" />
            <ContactInfo icon={Phone} title="Telefone" value="+258 87 574 0709" href="tel:+258875740709" color="bg-[var(--green-neo)]" />
            <ContactInfo icon={Phone} title="Telefone Alternativo" value="+258 87 343 2629" href="tel:+258873432629" color="bg-[var(--green-neo)]" />
            <ContactInfo icon={MapPin} title="Localização" value="Maputo, Moçambique" color="bg-foreground text-background" />
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-full h-full bg-foreground hidden md:block" />
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const payload = Object.fromEntries(new FormData(form).entries());
                  setStatus("sending");
                  setError("");
                  try {
                    const response = await fetch("/api/contact", {
                      method: "POST",
                      headers: { "content-type": "application/json" },
                      body: JSON.stringify(payload),
                    });
                    const result = (await response.json()) as { ok: boolean; delivered?: boolean; error?: string };
                    if (!response.ok || !result.ok) throw new Error(result.error ?? "Não foi possível enviar a mensagem.");
                    setDelivered(Boolean(result.delivered));
                    setStatus("sent");
                  } catch (err) {
                    setError(err instanceof Error ? err.message : "Não foi possível enviar a mensagem.");
                    setStatus("error");
                  }
                }}
                className="relative bg-background brutal-border-thick p-8 md:p-10 space-y-5"
              >
                {status === "sent" ? (
                  <div className="text-center py-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--green-neo)] brutal-border-thick mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-3xl mb-2">Mensagem recebida!</h3>
                    <p className="text-muted-foreground">
                      {delivered
                        ? "A sua mensagem foi entregue em geral@vatek.co.mz. Entraremos em contacto em breve."
                        : "Guardámos a sua mensagem e entraremos em contacto em breve."}
                    </p>
                    <p className="mt-4 font-mono text-xs text-muted-foreground">
                      Para uma resposta mais rápida: +258 87 574 0709
                    </p>
                  </div>
                ) : (
                  <>
                    <div aria-hidden="true" className="hidden">
                      <label>
                        Website
                        <input name="website" tabIndex={-1} autoComplete="off" />
                      </label>
                    </div>
                    <Field label="Nome" id="nome" name="name" required />
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Email" id="email" name="email" type="email" required />
                      <Field label="Telefone" id="telefone" name="phone" type="tel" />
                    </div>
                    <Field label="Empresa" id="empresa" name="company" />
                    <div>
                      <label htmlFor="servico" className="block font-mono text-xs uppercase tracking-widest mb-2">
                        Serviço de interesse
                      </label>
                      <select
                        id="servico"
                        name="service"
                        className="w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary"
                      >
                        <option>Criação de Websites</option>
                        <option>Cibersegurança</option>
                        <option>Inteligência Artificial</option>
                        <option>IT & Infraestrutura</option>
                        <option>Outro</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="mensagem" className="block font-mono text-xs uppercase tracking-widest mb-2">
                        Mensagem
                      </label>
                      <textarea
                        id="mensagem"
                        name="message"
                        rows={5}
                        required
                        minLength={10}
                        maxLength={5000}
                        className="w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary resize-none"
                        placeholder="Conte-nos sobre o seu projeto..."
                      />
                    </div>
                    {status === "error" && (
                      <p className="font-mono text-xs text-destructive">
                        {error} — pode também escrever diretamente para geral@vatek.co.mz.
                      </p>
                    )}
                    <BrutalButton type="submit" variant="cyan" size="lg" className="w-full" disabled={status === "sending"}>
                      {status === "sending" ? "A enviar..." : "Enviar mensagem"} <Send size={18} />
                    </BrutalButton>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  id,
  name,
  type = "text",
  required,
}: {
  label: string;
  id: string;
  name?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-mono text-xs uppercase tracking-widest mb-2">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={id}
        name={name ?? id}
        type={type}
        required={required}
        className="w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary"
      />
    </div>
  );
}

function ContactInfo({
  icon: Icon,
  title,
  value,
  href,
  color,
}: {
  icon: typeof Mail;
  title: string;
  value: string;
  href?: string;
  color: string;
}) {
  const content = (
    <div className={`${color} brutal-border-thick brutal-shadow p-6 brutal-hover flex items-start gap-4`}>
      <div className="w-12 h-12 bg-background text-foreground border-3 border-foreground flex items-center justify-center shrink-0">
        <Icon size={22} />
      </div>
      <div>
        <div className="font-mono text-xs uppercase tracking-widest opacity-70">{title}</div>
        <div className="font-display text-xl mt-1">{value}</div>
      </div>
    </div>
  );
  if (href) return <a href={href} className="block">{content}</a>;
  return content;
}
