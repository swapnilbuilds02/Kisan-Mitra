# Starts the Kisan Mitra local development API (loopback only, console OTP).
# OTP codes are printed in this window. Keep it open during Admin activation.
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$envFile = Join-Path $repoRoot '.env'
if (-not (Test-Path -LiteralPath $envFile)) {
    throw "Missing $envFile. Run the one-time local bootstrap described in docs/LOCAL_DEVELOPMENT_SETUP.md first."
}

Get-Content -LiteralPath $envFile | ForEach-Object {
    $line = $_.Trim()
    if ($line.Length -eq 0 -or $line.StartsWith('#')) { return }
    $idx = $line.IndexOf('=')
    if ($idx -lt 1) { return }
    $name = $line.Substring(0, $idx)
    $value = $line.Substring($idx + 1)
    Set-Item -LiteralPath "Env:$name" -Value $value
}

Set-Location -LiteralPath $repoRoot
Write-Host 'Kisan Mitra API: http://127.0.0.1:8000  (OTP codes print here)'
python -m backend.local_dev_server --port 8000
