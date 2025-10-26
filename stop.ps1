# Stop all Node.js processes
Write-Host "Stopping all Node.js processes..." -ForegroundColor Yellow

$processes = Get-Process -Name "node" -ErrorAction SilentlyContinue
if ($processes) {
    $processes | Stop-Process -Force
    Write-Host "All Node.js processes stopped." -ForegroundColor Green
}
else {
    Write-Host "No Node.js processes were running." -ForegroundColor Yellow
}

Write-Host ""
Read-Host "Press Enter to exit"
