# VATEK Digital Force

Website oficial da VATEK com blog integrado e um AI-CMS local para gestão de conteúdos.

## Stack

- TanStack Start (React 19 + TypeScript)
- Vite 7
- Tailwind CSS 4
- Cloudflare Workers (build de produção)
- SQLite local via `node:sqlite` para o CMS

## Desenvolvimento local

```bash
npm install
npm run dev        # http://localhost:8080
```

- Website: http://localhost:8080
- Blog: http://localhost:8080/blog
- Painel AI-CMS: http://localhost:8080/admin (utilizador `admin`; palavra-passe em `data/admin-password.txt`)

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run lint` | ESLint |
| `node node_modules/typescript/bin/tsc --noEmit` | Verificação de tipos |
| `npm run cms:test` | Testes de integração do CMS (servidor local a correr) |
| `npm run contact:test` | Testes do formulário de contacto |
| `npm run cms:publish -- <ficheiro.md>` | Publica um post markdown no CMS |
| `npm run cms:password -- "<nova>"` | Muda a palavra-passe local do admin |

## Estrutura

```
src/
  routes/            páginas (website, blog, admin, API do agente, media)
  components/        UI do website e do painel
  server/cms/        lógica de servidor do CMS (SQLite, auth, artigos, media)
  cms/functions.ts   server functions usadas pelo painel
public/              robots.txt, sitemap.xml
scripts/             ferramentas e testes do CMS
data/                base de dados, segredos e uploads locais (gitignored)
```

## Blog e CMS

O blog público lê apenas artigos publicados. O painel permite criar, aprovar, agendar e publicar artigos, gerir categorias, etiquetas, imagens, SEO e tokens de API para o agente OpenBot.

Detalhes em [AI-CMS.md](./AI-CMS.md).

## Configuração

Variáveis opcionais do CMS (ver `.env.example`):

- `CMS_ADMIN_PASSWORD` — palavra-passe inicial do admin
- `CMS_SESSION_SECRET` — segredo das sessões (gerado localmente se ausente)
- `CONTACT_TO` — destino do formulário de contacto (por omissão `geral@vatek.co.mz`)
- `CONTACT_FROM` / `RESEND_API_KEY` — remetente e chave para envio real do email (sem chave, as mensagens ficam guardadas no painel)

Não coloque chaves reais em ficheiros versionados.
