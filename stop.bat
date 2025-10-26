@echo off
echo Stopping all Node.js processes...
taskkill /F /IM node.exe >nul 2>&1
if %errorlevel% equ 0 (
    echo All Node.js processes stopped.
) else (
    echo No Node.js processes were running.
)
echo.
echo Press any key to exit...
pause >nul
