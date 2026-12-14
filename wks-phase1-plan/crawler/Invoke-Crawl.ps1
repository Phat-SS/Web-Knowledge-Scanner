<#
.SYNOPSIS
  Runs the CRM-Dev crawler until the scan is complete, re-logging in automatically when the session expires.
.DESCRIPTION
  Credentials are taken, in order, from: existing WKS_EMAIL/WKS_PASSWORD environment variables, then the
  Windows DPAPI credential file .wks/private/crm-dev-credential.xml (same Windows account only).
  They are exported only for the child process and removed afterwards. Never printed.
.EXAMPLE
  ./crawler/Invoke-Crawl.ps1                # resume or start
  ./crawler/Invoke-Crawl.ps1 -Fresh         # discard checkpoint, rescan everything
  ./crawler/Invoke-Crawl.ps1 -Headed -Limit 5
#>
param([switch]$Fresh, [switch]$Headed, [int]$Limit = 0, [ValidateSet('scan','finalize')][string]$Command = 'scan')
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
  if (-not (Test-Path (Join-Path $root 'dist/crawler/cli.js'))) { npm.cmd run build; if ($LASTEXITCODE -ne 0) { throw 'build failed' } }
  $setEnv = $false
  if (-not $env:WKS_EMAIL -or -not $env:WKS_PASSWORD) {
    $file = Join-Path $root '.wks/private/crm-dev-credential.xml'
    if (Test-Path $file) {
      $cred = Import-Clixml -LiteralPath $file
      $env:WKS_EMAIL = $cred.UserName
      $env:WKS_PASSWORD = $cred.GetNetworkCredential().Password
      $setEnv = $true
    } else { Write-Warning 'No WKS_EMAIL/WKS_PASSWORD and no DPAPI credential file: the crawler can only reuse a saved session.' }
  }
  $cliArgs = @('dist/crawler/cli.js', $Command, '--config', 'crawler/config/crm-dev.yaml')
  if ($Command -eq 'scan') {
    if ($Fresh) { $cliArgs += '--fresh' }
    if ($Headed) { $cliArgs += '--headed' }
    if ($Limit -gt 0) { $cliArgs += @('--limit', $Limit) }
  }
  node @cliArgs
  exit $LASTEXITCODE
} finally {
  if ($setEnv) { Remove-Item Env:WKS_EMAIL, Env:WKS_PASSWORD -ErrorAction SilentlyContinue }
  Pop-Location
}
