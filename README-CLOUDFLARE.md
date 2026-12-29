# Publicar o site VATEK na Cloudflare (grátis)

Este pacote já leva o site preparado para **Cloudflare Workers + D1 + R2**:

- **Worker:** site, blog, painel `/admin` e APIs (`/api/contact`, `/api/agent`, `/media/*`).
- **D1 (`vatek-cms`):** artigos, categorias, mensagens de contacto, utilizadores, tokens e limites de tentativas. Cria as tabelas e o conteúdo inicial sozinha no primeiro arranque.
- **R2 (`vatek-media`):** imagens carregadas no painel.
- **`.output/`:** build já compilado (o mesmo que foi testado com o `wrangler` local).

## Antes de começar

1. Conta gratuita na Cloudflare: https://dash.cloudflare.com/sign-up
2. Node.js 22 ou superior instalado: https://nodejs.org
3. Abrir o PowerShell na pasta onde este ZIP foi extraído.
4. A Cloudflare pode pedir um meio de pagamento para ativar o R2. Até **10 GB/mês** o custo é **$0**; o plano gratuito do Workers/D1 continua sem custo.

## Opção rápida (script)

```powershell
powershell -ExecutionPolicy Bypass -File .\publicar-cloudflare.ps1
```

O script abre o login da Cloudflare no browser, cria a base D1 e o balde R2 (ou reutiliza se já existirem), pede a password inicial do admin, gera o segredo de sessão, atualiza as configurações e publica. No fim mostra o endereço `https://vatek-website.<seu-subdominio>.workers.dev`.

## Opção manual (passo a passo)

### 1. Entrar na Cloudflare

```powershell
npx --yes wrangler@4.176.1 login
```

### 2. Criar a base de dados D1

```powershell
npx --yes wrangler@4.176.1 d1 create vatek-cms
```

Copie o `database_id` devolvido (formato `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`) e substitua o valor `00000000-0000-0000-0000-000000000000` **nos dois ficheiros**:

- `wrangler.jsonc`
- `.output/server/wrangler.json`

(Se preferir editar só `wrangler.jsonc`, corrija-o e corra `npm install` e `npm run build` antes de publicar.)

### 3. Criar o balde R2 para imagens

```powershell
npx --yes wrangler@4.176.1 r2 bucket create vatek-media
```

### 4. Definir os segredos

```powershell
npx --yes wrangler@4.176.1 secret put CMS_ADMIN_PASSWORD
```

Escreva a password que quer usar no painel `/admin` (utilizador `admin`). É usada apenas para criar o utilizador na primeira vez; fica guardada só como hash na D1.

```powershell
npx --yes wrangler@4.176.1 secret put CMS_SESSION_SECRET
```

Cole uma chave aleatória longa. Para gerar uma no PowerShell:

```powershell
-join ((1..64) | ForEach-Object { '{0:x}' -f (Get-Random -Max 16) })
```

### 5. Publicar

```powershell
npx --yes wrangler@4.176.1 deploy -c .output/server/wrangler.json
```

> Se tiver editado apenas `.output/server/wrangler.json` (sem reconstruir), use exatamente o comando acima. Se editou `wrangler.jsonc` e correu `npm install` + `npm run build`, pode usar só `npx --yes wrangler@4.176.1 deploy`.

O primeiro deploy pode demorar alguns segundos. As tabelas e o conteúdo inicial (categorias, 2 artigos de exemplo, configurações) são criados no primeiro acesso ao site.

> **Nota sobre o dashboard:** o botão de upload de ZIP do dashboard da Cloudflare serve para sites estáticos. Este site tem um Worker (SSR + CMS), por isso a publicação é feita pelo Wrangler com os comandos acima (ou pelo script). Não é preciso colar código no editor do dashboard.

### 6. Confirmar

Abra o endereço `https://vatek-website.<seu-subdominio>.workers.dev` e verifique:

- `/` e `/blog` carregam artigos;
- `https://.../sitemap.xml` e `/robots.txt` respondem;
- `/admin` aceita `admin` + a password definida no passo 4;
- no painel, **Media** permite carregar uma imagem e ela abre em `/media/...`.

## Email do formulário (opcional, recomendado)

Sem configuração, as mensagens ficam guardadas na D1 e visíveis em `/admin` (com o aviso "Serviço de email não configurado").

Para receber aviso em `geral@vatek.co.mz` com a **Resend** (3.000 emails/mês grátis):

1. Criar conta em https://resend.com e verificar o domínio `vatek.co.mz` (registos DNS).
2. Guardar a chave como segredo:

```powershell
npx --yes wrangler@4.176.1 secret put RESEND_API_KEY
```

3. (Opcional) Definir variáveis no painel da Cloudflare, em **Workers & Pages > vatek-website > Settings > Variables**:
   - `CONTACT_FROM` = `VATEK Website <geral@vatek.co.mz>` (tem de ser um endereço do domínio verificado)
   - `CONTACT_TO` = `geral@vatek.co.mz`

O SMTP também funciona pelo painel, mas a Resend é mais simples num Worker.

## Ligar o domínio `vatek.co.mz`

Só depois de o site estar publicado e testado no endereço `workers.dev`:

1. No painel da Cloudflare: **Workers & Pages > vatek-website > Settings > Domains & Routes > Add > Custom Domain**, escrever `vatek.co.mz` e (depois) `www.vatek.co.mz`.
2. A Cloudflare cria o registo DNS e o certificado HTTPS.
3. No registador do domínio, trocar os nameservers da Vercel pelos dois que a Cloudflare indicar (`*.ns.cloudflare.com`). Antes de trocar, copiar os registos MX e TXT SPF para a zona da Cloudflare para não perder o email.

## Variáveis e segredos

| Nome | Tipo | Obrigatório | Para que serve |
|---|---|---|---|
| `CMS_ADMIN_PASSWORD` | segredo | sim (1.ª vez) | Password inicial do utilizador `admin` |
| `CMS_SESSION_SECRET` | segredo | sim | Assina sessões do painel e tokens da API. Sem ele, o login falha com aviso |
| `RESEND_API_KEY` | segredo | não | Envio real dos emails do formulário |
| `CONTACT_FROM` | variável | não | Remetente verificado na Resend (por defeito `onboarding@resend.dev`, só para testes) |
| `CONTACT_TO` | variável | não | Destino das mensagens (por defeito `geral@vatek.co.mz`) |

## Desenvolvimento local

O código continua a funcionar sem Cloudflare: em `npm run dev` usa SQLite em `data/cms.db` e a pasta `data/uploads`. Os testes de produção local podem ser feitos com:

```powershell
npm install
npm run build
npx --yes wrangler@4.176.1 dev -c .output/server/wrangler.json
```

Para o login e o painel funcionarem nesse teste local, crie um ficheiro `.dev.vars` na raiz (não vai para o Git nem para o ZIP) com:

```
CMS_SESSION_SECRET=qualquer-segredo-longo-de-teste
CMS_ADMIN_PASSWORD=uma-password-de-teste-com-8+
```

## Seus dados

- O conteúdo actual do site local (artigos publicados, imagens, mensagens) **não** vai automaticamente para a D1. A D1 nova começa com as categorias e 2 artigos de exemplo.
- Para levar os artigos reais, pode copiá-los pelo painel `/admin` (Novo artigo) ou pedir a migração dos dados locais para D1.
