# Starts the public Site on port 3000 (production build).
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Set-Location -LiteralPath (Join-Path $repoRoot 'site')
Write-Host 'Public Site: http://localhost:3000'
npm run start
