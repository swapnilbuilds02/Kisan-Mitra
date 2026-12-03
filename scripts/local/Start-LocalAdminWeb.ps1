# Starts the Owner/Admin Web on port 3001 (production build).
# AUTH_API_URL comes from web/.env.local (gitignored).
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$webEnv = Join-Path $repoRoot 'web\.env.local'
if (-not (Test-Path -LiteralPath $webEnv)) {
    throw "Missing $webEnv. Run the one-time local bootstrap described in docs/LOCAL_DEVELOPMENT_SETUP.md first."
}
Set-Location -LiteralPath (Join-Path $repoRoot 'web')
Write-Host 'Admin Web: http://localhost:3001/login'
npm run start
