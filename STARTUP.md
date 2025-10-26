# MYSTERIOUS TRAVIS - Development Startup

## Quick Start

### Option 1: Windows Batch Script (Recommended)
Double-click `start.bat` or run from command prompt:
```cmd
start.bat
```

### Option 2: PowerShell Script
Right-click `start.ps1` and select "Run with PowerShell" or run from PowerShell:
```powershell
.\start.ps1
```

### Option 3: Manual Start
```cmd
# Install dependencies
npm install
cd services\mock-api
npm install
cd ..\..

# Start mock API server (in one terminal)
cd services\mock-api
npm run dev

# Start frontend server (in another terminal)
npm run dev
```

## What the Scripts Do

1. **Check Prerequisites**: Verifies Node.js and npm are installed
2. **Install Dependencies**: Runs `npm install` for both root and mock API
3. **Start Servers**: Launches both development servers
4. **Open Browser**: Automatically opens http://localhost:5173

## Access Points

- **Frontend**: http://localhost:5173
- **Mock API**: http://localhost:5179
- **API Endpoints**: 
  - GET /api/news
  - GET /api/patches
  - POST /api/login
  - POST /api/queue
  - POST /api/telemetry

## Stopping the Servers

- **Batch Script**: Close the terminal windows or press Ctrl+C in each
- **PowerShell**: Close the terminal windows or press Ctrl+C in each
- **Manual**: Press Ctrl+C in each terminal running the servers

## Troubleshooting

- **Port Already in Use**: Kill existing Node processes with `taskkill /F /IM node.exe`
- **Permission Issues**: Run PowerShell as Administrator
- **Dependencies Issues**: Delete `node_modules` folders and run scripts again
