# MYSTERIOUS TRAVIS Development Startup Script
Write-Host "Starting MYSTERIOUS TRAVIS Development Environment..." -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "npm version: $npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "ERROR: npm is not available" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Installing mock API dependencies..." -ForegroundColor Yellow
Set-Location "services\mock-api"
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install mock API dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Set-Location "..\.."

Write-Host ""
Write-Host "Killing any existing Node processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Starting development servers..." -ForegroundColor Cyan
Write-Host ""
Write-Host "Frontend will be available at: http://localhost:5173" -ForegroundColor Green
Write-Host "Mock API will be available at: http://localhost:5179" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop all servers" -ForegroundColor Yellow
Write-Host ""

# Start mock API server in background
Write-Host "Starting Mock API Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'services\mock-api'; npm run dev" -WindowStyle Normal

# Wait a moment for API server to start
Start-Sleep -Seconds 5

# Start frontend server in background
Write-Host "Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "Both servers are starting up..." -ForegroundColor Cyan
Write-Host "Check the opened terminal windows for any errors." -ForegroundColor Yellow
Write-Host ""

# Open browser after a delay
Write-Host "Opening browser in 5 seconds..." -ForegroundColor Cyan
Start-Sleep -Seconds 5
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "Development environment is running!" -ForegroundColor Green
Write-Host "Close this window to keep servers running in background." -ForegroundColor Yellow
Read-Host "Press Enter to exit"
