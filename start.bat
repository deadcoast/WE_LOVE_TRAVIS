@echo off
echo Starting MYSTERIOUS TRAVIS Development Environment...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not available
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Installing mock API dependencies...
cd services\mock-api
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install mock API dependencies
    pause
    exit /b 1
)
cd ..\..

echo.
echo Killing any existing Node processes...
taskkill /F /IM node.exe >nul 2>&1

echo.
echo Starting development servers...
echo.
echo Frontend will be available at: http://localhost:5173
echo Mock API will be available at: http://localhost:5179
echo.
echo Press Ctrl+C to stop all servers
echo.

REM Start both servers concurrently
start "Mock API Server" cmd /k "cd services\mock-api && npm run dev"
timeout /t 5 /nobreak >nul
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting up...
echo Check the opened terminal windows for any errors.
echo.
echo Opening browser in 5 seconds...
timeout /t 5 /nobreak >nul
start http://localhost:5173

echo.
echo Development environment is running!
echo Close this window to keep servers running in background.
pause
