# Publica o site VATEK na Cloudflare (Worker + D1 + R2).
# Uso: powershell -ExecutionPolicy Bypass -File .\publicar-cloudflare.ps1
# Pode ser corrido novamente: reaproveita a base D1, o balde e os segredos ja existentes.

$ErrorActionPreference = "Continue"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$wrangler = "wrangler@4.176.1"
$deployConfig = Join-Path $root ".output\server\wrangler.json"

if (-not (Test-Path $deployConfig)) {
    Write-Host "Falta a pasta .output (build). Extraia o ZIP completo ou corra: npm install; npm run build" -ForegroundColor Red
    exit 1
}
if (-not (Get-Command npx -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js nao encontrado. Instale o Node.js 22 ou superior em https://nodejs.org e volte a correr o script." -ForegroundColor Red
    exit 1
}

function Invoke-Wrangler {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$WranglerArgs)
    $output = & npx --yes $wrangler @WranglerArgs 2>&1 | Out-String
    return $output
}

Write-Host "=== 1/6 Cloudflare login ===" -ForegroundColor Cyan
$who = Invoke-Wrangler whoami
if ($LASTEXITCODE -ne 0 -or $who -match "not authenticated") {
    Write-Host "A abrir o login da Cloudflare no browser..."
    & npx --yes $wrangler login
    $who = Invoke-Wrangler whoami
    if ($LASTEXITCODE -ne 0 -or $who -match "not authenticated") {
        Write-Host "Login nao concluido. Corra novamente o script." -ForegroundColor Red
        exit 1
    }
}
Write-Host "Sessao Cloudflare autenticada."

Write-Host "=== 2/6 Base de dados D1 (vatek-cms) ===" -ForegroundColor Cyan
$databaseId = $null
try {
    $listJson = Invoke-Wrangler d1 list --json
    $start = $listJson.IndexOf("[")
    if ($start -ge 0) {
        $dbs = $listJson.Substring($start) | ConvertFrom-Json
        $existing = $dbs | Where-Object { $_.name -eq "vatek-cms" } | Select-Object -First 1
        if ($existing) { $databaseId = $existing.uuid }
    }
} catch { }

if (-not $databaseId) {
    $created = Invoke-Wrangler d1 create vatek-cms
    if ($created -match "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}") {
        $databaseId = $Matches[0]
    }
}
if (-not $databaseId) {
    Write-Host "Nao foi possivel criar ou encontrar a base D1 'vatek-cms'. Detalhe:" -ForegroundColor Red
    Write-Host $created
    exit 1
}
Write-Host "D1: $databaseId"

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
foreach ($relative in @("wrangler.jsonc", ".output\server\wrangler.json")) {
    $path = Join-Path $root $relative
    if (Test-Path $path) {
        $text = [IO.File]::ReadAllText($path)
        $updated = [regex]::Replace($text, "00000000-0000-0000-0000-000000000000", $databaseId)
        if ($updated -ne $text) { [IO.File]::WriteAllText($path, $updated, $utf8NoBom) }
    }
}

Write-Host "=== 3/6 Balde R2 (vatek-media) ===" -ForegroundColor Cyan
$bucketOut = Invoke-Wrangler r2 bucket create vatek-media
if ($bucketOut -match "already exists|already own|10004") {
    Write-Host "Balde R2 'vatek-media' ja existe."
} elseif ($bucketOut -match "error|ERROR|failed|Failed") {
    Write-Host $bucketOut
    Write-Host "Nao foi possivel criar o balde R2. Se a Cloudflare pedir para ativar o R2, ative-o no painel (10 GB/mes gratis) e corra o script novamente." -ForegroundColor Red
    exit 1
} else {
    Write-Host "Balde R2 'vatek-media' criado."
}

Write-Host "=== 4/6 Segredos ===" -ForegroundColor Cyan
$secretNames = @()
try {
    $secretsJson = Invoke-Wrangler secret list --format json
    $start = $secretsJson.IndexOf("[")
    if ($start -ge 0) {
        $parsed = $secretsJson.Substring($start) | ConvertFrom-Json
        $secretNames = @($parsed | ForEach-Object { $_.name })
    }
} catch { }

if ($secretNames -contains "CMS_SESSION_SECRET") {
    Write-Host "CMS_SESSION_SECRET ja configurado."
} else {
    $bytes = New-Object byte[] 32
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    $rng.GetBytes($bytes)
    $rng.Dispose()
    $sessionSecret = -join ($bytes | ForEach-Object { $_.ToString("x2") })
    $out = $sessionSecret | & npx --yes $wrangler secret put CMS_SESSION_SECRET 2>&1 | Out-String
    if ($LASTEXITCODE -ne 0) {
        Write-Host $out
        Write-Host "Falha ao guardar CMS_SESSION_SECRET." -ForegroundColor Red
        exit 1
    }
    Write-Host "CMS_SESSION_SECRET gerado e guardado."
}

if ($secretNames -contains "CMS_ADMIN_PASSWORD") {
    Write-Host "CMS_ADMIN_PASSWORD ja configurado (para alterar: npx wrangler secret put CMS_ADMIN_PASSWORD)."
} else {
    $sec = Read-Host "Defina a password do admin (utilizador admin, minimo 8 caracteres)" -AsSecureString
    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
    $plain = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    if ($plain.Length -lt 8) {
        Write-Host "A password tem de ter pelo menos 8 caracteres. Corra o script novamente." -ForegroundColor Red
        exit 1
    }
    $out = $plain | & npx --yes $wrangler secret put CMS_ADMIN_PASSWORD 2>&1 | Out-String
    $plain = $null
    if ($LASTEXITCODE -ne 0) {
        Write-Host $out
        Write-Host "Falha ao guardar CMS_ADMIN_PASSWORD." -ForegroundColor Red
        exit 1
    }
    Write-Host "CMS_ADMIN_PASSWORD guardado (so fica como hash na D1)."
}

Write-Host "=== 5/6 Email (opcional) ===" -ForegroundColor Cyan
Write-Host "Para receber emails do formulario configure RESEND_API_KEY, CONTACT_FROM e CONTACT_TO (ver README-CLOUDFLARE.md)."

Write-Host "=== 6/6 Publicar Worker ===" -ForegroundColor Cyan
& npx --yes $wrangler deploy -c .output/server/wrangler.json
if ($LASTEXITCODE -ne 0) {
    Write-Host "O deploy falhou. Veja a mensagem acima." -ForegroundColor Red
    exit 1
}
Write-Host ""
Write-Host "Publicado. Abra o endereco https://vatek-website.<seu-subdominio>.workers.dev e teste /, /blog e /admin." -ForegroundColor Green
