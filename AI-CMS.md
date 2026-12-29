# VATEK AI-CMS

Sistema local de gestão de conteúdos para o website VATEK, construído sobre o projeto existente (TanStack Start + React + Tailwind + Cloudflare Workers).

## Acesso local

- Website: http://localhost:8080
- Painel AI-CMS: http://localhost:8080/admin
- Blog público: http://localhost:8080/blog
- Utilizador: `admin`
- Palavra-passe local: guardada em `data/admin-password.txt` (não versionada)

Arranque:

```bash
npm run dev
```

## O que foi implementado

- **Dashboard** com estatísticas, agendamentos e atividade recente.
- **Artigos**: criar, editar, apagar, rascunho, revisão, aprovação, agendamento e publicação.
- **Editor** com markdown, resumo, imagem de capa, categoria, etiquetas e gestor de SEO (title, meta description, palavras-chave, canonical).
- **Calendário editorial** agrupado por dia.
- **Categorias e etiquetas**.
- **Media**: upload de imagens (PNG/JPG/WEBP/GIF/SVG, até 5 MB), listagem e URL pública `/media/<ficheiro>`.
- **Histórico** de atividades (admin, agente, agendador).
- **Configurações do agente**: tom, palavras-chave, regras, modo de aprovação e tokens de API.
- **Mensagens do formulário de contacto**: cada envio é gravado na base de dados e fica visível no painel (estado, entrega, resposta).
- **Blog público** em `/blog` e `/blog/<slug>`, só com artigos publicados, com SEO dinâmico e contador de vistas.
- **Agendador**: publica artigos agendados cuja data já passou (executa ao abrir o painel/blog ou manualmente).

## Arquitetura

```
src/server/cms/    lógica só de servidor (SQLite, auth, artigos, media, tokens)
src/cms/functions.ts  server functions (RPC) usadas pelo painel
src/routes/admin.tsx   painel administrativo
src/routes/blog.*      blog público
src/routes/api.agent.tsx  API HTTP do agente
src/routes/media.$filename.tsx  serve imagens
data/              base de dados e uploads locais (gitignored)
```

- Base de dados: SQLite via `node:sqlite` em `data/cms.db`.
- Autenticação do painel: sessão assinada (HMAC) em cookie `httpOnly`.
- API do agente: token `Bearer vtek_...`, guardado apenas como hash.
- Nenhuma credencial é escrita no código-fonte.

## API do agente

Criar um token no painel: Configurações → Tokens da API.

```bash
curl -H "Authorization: Bearer vtek_..." http://localhost:8080/api/agent
```

Acções `POST /api/agent` com JSON:

```json
{"action":"create","title":"Título","content":"## Secção","category_id":1}
{"action":"schedule","id":10,"scheduled_at":"2026-12-20T09:00:00Z"}
{"action":"publish","id":10}
{"action":"run-scheduler"}
```

No modo de aprovação manual, `publish` exige que o artigo esteja aprovado no painel.

## Testes

Com o servidor local a correr:

```bash
node scripts/cms-api-test.mjs
```

Cobre autenticação da API, criação de rascunhos, slugs únicos, bloqueio de publicação sem aprovação, publicação, visibilidade no blog, agendamento e agendador.

Verificações adicionais: `node node_modules/typescript/bin/tsc --noEmit` e `npm run build`.

## Limitações

- Armazenamento SQLite local: para produção em Cloudflare seria necessário migrar para D1 (o schema é compatível em conceito).
- Um único utilizador administrador; não há recuperação de palavra-passe.
- Agendador "lazy" (sem cron externo).
- Sem envio de email nem notificações.
- A geração de conteúdo é feita pelo agente OpenBot através da API; o botão "Gerar rascunho" cria apenas um esqueleto.
- Nada foi enviado para GitHub nem para produção.
