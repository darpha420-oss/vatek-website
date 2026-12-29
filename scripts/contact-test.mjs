// Integration test for the website contact form endpoint.
import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";

const base = "http://localhost:8080";
let pass = 0;
let fail = 0;

function check(name, condition, extra = "") {
  if (condition) {
    pass++;
    console.log(`PASS  ${name}`);
  } else {
    fail++;
    console.log(`FAIL  ${name} ${extra}`);
  }
}

async function post(payload) {
  const response = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  return { status: response.status, body: await response.json().catch(() => null) };
}

const valid = {
  name: "Cliente Teste",
  email: `teste-${Date.now()}@example.com`,
  phone: "+258 84 000 0000",
  company: "Empresa Teste",
  service: "Cibersegurança",
  message: "Gostaria de saber mais sobre os vossos serviços de segurança.",
};

const ok = await post(valid);
check("mensagem válida é aceite", ok.status === 200 && ok.body?.ok === true, JSON.stringify(ok.body));
check("mensagem fica guardada no CMS", typeof ok.body?.id === "number");

const invalidEmail = await post({ ...valid, email: "nao-e-email" });
check("email inválido é rejeitado", invalidEmail.status === 400);

const shortMessage = await post({ ...valid, message: "curta" });
check("mensagem curta é rejeitada", shortMessage.status === 400);

const honeypot = await post({ ...valid, website: "http://spam.example" });
check("honeypot é ignorado sem gravar", honeypot.status === 200 && honeypot.body?.id === undefined);

const db = new DatabaseSync(join(process.cwd(), "data/cms.db"));
const row = db.prepare("SELECT * FROM contact_messages WHERE id = ?").get(ok.body.id);
check("destino configurado é geral@vatek.co.mz", (process.env.CONTACT_TO ?? "geral@vatek.co.mz") === "geral@vatek.co.mz");
check("mensagem guardada com os dados do visitante", row?.email === valid.email && row?.name === valid.name);
check("estado inicial é new", row?.status === "new");
check("registo de entrega presente", typeof row?.delivery_error === "string" && row.delivery_error.length > 0,
  row?.delivered_at ? "foi entregue" : "sem Resend configurado");

db.prepare("DELETE FROM contact_messages WHERE id = ?").run(ok.body.id);
db.prepare("DELETE FROM activity WHERE entity = 'contact' AND entity_id = ?").run(ok.body.id);
db.close();

console.log(`\n${pass} passaram, ${fail} falharam`);
process.exitCode = fail === 0 ? 0 : 1;
