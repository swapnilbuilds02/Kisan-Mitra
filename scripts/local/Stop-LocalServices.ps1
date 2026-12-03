# Stops only the Kisan Mitra local services started from this repository:
# the local development API, the public Site, and the Owner/Admin Web.
# Unrelated processes on the same machine are never touched.
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)

$pythonTargets = @(Get-CimInstance Win32_Process -Filter "Name='python.exe'" |
    Where-Object { $_.CommandLine -like '*backend.local_dev_server*' })

$sitePattern = "*$([char]34)$repoRoot\site\node_modules\next*"
$webPattern = "*$([char]34)$repoRoot\web\node_modules\next*"
$nodeTargets = @(Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
    Where-Object {
        $cl = $_.CommandLine
        ($cl -like $sitePattern -or $cl -like $webPattern -or
         $cl -like "*$repoRoot\site\node_modules\next*" -or
         $cl -like "*$repoRoot\web\node_modules\next*")
    })

$stopped = 0
foreach ($proc in ($pythonTargets + $nodeTargets)) {
    if ($proc -and $proc.ProcessId -ne $PID) {
        & taskkill.exe /PID $proc.ProcessId /T /F 2>$null | Out-Null
        if ($LASTEXITCODE -eq 0) { $stopped++ }
    }
}
if ($stopped -eq 0) {
    Write-Host 'No running Kisan Mitra local services found.'
} else {
    Write-Host "Stopped $stopped local service process tree(s)."
}
