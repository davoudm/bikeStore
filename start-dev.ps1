# اجرای همزمان بک‌اند و فرانت‌اند بایک‌استور
# استفاده: راست‌کلیک روی فایل -> Run with PowerShell  یا اجرای دستور .\start-dev.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# اضافه کردن مسیر dotnet و node به PATH در صورتی که به صورت دستی نصب شده باشند
$dotnetLocal = Join-Path $env:LOCALAPPDATA 'Microsoft\dotnet'
if (Test-Path $dotnetLocal) {
    $env:Path = "$dotnetLocal;" + $env:Path
    $env:DOTNET_ROOT = $dotnetLocal
}

$nodeDir = Get-ChildItem (Join-Path $env:LOCALAPPDATA 'Programs\nodejs') -Directory -ErrorAction SilentlyContinue |
    Where-Object { Test-Path (Join-Path $_.FullName 'node.exe') } |
    Sort-Object Name -Descending | Select-Object -First 1
if ($nodeDir) {
    $env:Path = "$($nodeDir.FullName);" + $env:Path
}

if (-not (Get-Command dotnet -ErrorAction SilentlyContinue)) {
    Write-Host "خطا: dotnet پیدا نشد. لطفاً .NET 8 SDK را نصب کنید." -ForegroundColor Red
    pause
    exit 1
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "خطا: npm پیدا نشد. لطفاً Node.js نصب کنید." -ForegroundColor Red
    pause
    exit 1
}

Write-Host "Starting BikeStore Backend on http://localhost:5000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList @(
    '-NoExit', '-Command',
    "`$env:Path = '$dotnetLocal;' + `$env:Path; `$env:DOTNET_ROOT = '$dotnetLocal'; cd '$root\backend\src\BikeStore.Api'; dotnet run --launch-profile http"
)

Write-Host "Starting BikeStore Frontend on http://localhost:4200 ..." -ForegroundColor Cyan
$nodePath = if ($nodeDir) { "$($nodeDir.FullName);" } else { "" }
Start-Process powershell -ArgumentList @(
    '-NoExit', '-Command',
    "`$env:Path = '$nodePath' + `$env:Path; cd '$root\frontend'; if (-not (Test-Path 'node_modules')) { npm install }; npm start"
)

Write-Host "Done! دو پنجره ترمینال برای بک‌اند و فرانت‌اند باز شد." -ForegroundColor Green
Write-Host "سایت به محض پایان کامپایل (حدود ۱۰ تا ۲۰ ثانیه) به صورت خودکار در مرورگر باز می‌شود: http://localhost:4200" -ForegroundColor Yellow
