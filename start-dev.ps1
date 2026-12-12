param(
  [int]$Port = 3000,
  [switch]$NoInstall,
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'

function Test-PortAvailable {
  param([int]$CandidatePort)

  $listener = $null
  try {
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $CandidatePort)
    $listener.Start()
    return $true
  } catch {
    return $false
  } finally {
    if ($listener) {
      $listener.Stop()
    }
  }
}

function Get-AvailablePort {
  param([int]$StartPort)

  for ($candidate = $StartPort; $candidate -lt ($StartPort + 20); $candidate++) {
    if (Test-PortAvailable -CandidatePort $candidate) {
      return $candidate
    }
  }

  throw "No available port found from $StartPort to $($StartPort + 19)."
}

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $ProjectRoot

if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot 'package.json'))) {
  throw "package.json was not found. Make sure this script is in the project root."
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "node was not found. Install Node.js 20 or newer first."
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw "npm was not found. Make sure Node.js/npm is installed correctly."
}

$nodeModulesPath = Join-Path $ProjectRoot 'node_modules'
if (-not $NoInstall -and -not (Test-Path -LiteralPath $nodeModulesPath)) {
  Write-Host "node_modules was not found. Running npm install..." -ForegroundColor Cyan
  npm install
}

$envPath = Join-Path $ProjectRoot '.env'
$envExamplePath = Join-Path $ProjectRoot '.env.example'
if (-not (Test-Path -LiteralPath $envPath) -and (Test-Path -LiteralPath $envExamplePath)) {
  Copy-Item -LiteralPath $envExamplePath -Destination $envPath
  Write-Host "Created .env from .env.example. Add GEMINI_API_KEY there to enable AI readings." -ForegroundColor Yellow
}

$selectedPort = Get-AvailablePort -StartPort $Port
$url = "http://localhost:$selectedPort"

Write-Host "Starting the Arcana Mirror development server:" -ForegroundColor Green
Write-Host "  Project: $ProjectRoot"
Write-Host "  URL: $url"
Write-Host ""
Write-Host "Press Ctrl+C in this window to stop the server." -ForegroundColor DarkGray

if (-not $NoBrowser) {
  Start-Job -ScriptBlock {
    param($TargetUrl)
    Start-Sleep -Seconds 3
    Start-Process $TargetUrl
  } -ArgumentList $url | Out-Null
}

npm run dev -- --port $selectedPort
