@echo off
REM SOLVER - Quick Start Script for Windows

echo.
echo ================================
echo 🚀 SOLVER Marketing Agency Setup
echo ================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    exit /b 1
)

echo ✓ Node.js installed
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd server

if not exist node_modules (
    call npm install
) else (
    echo ✓ Dependencies already installed
)

if not exist .env (
    copy .env.example .env
    echo ⚠️  Please update server\.env with your configuration
)

cd ..
echo ✓ Backend setup complete
echo.

REM Frontend Setup
echo 📦 Setting up Frontend...
cd client

if not exist node_modules (
    call npm install
) else (
    echo ✓ Dependencies already installed
)

if not exist .env (
    copy .env.example .env
    echo ✓ Frontend .env created
)

cd ..
echo ✓ Frontend setup complete
echo.

echo ================================
echo ✅ Setup Complete!
echo ================================
echo.
echo Next steps:
echo 1. Update server\.env with your MongoDB URI and email credentials
echo 2. Seed database: cd server ^&^& npm run seed
echo 3. Start backend: cd server ^&^& npm run dev
echo 4. In new terminal, start frontend: cd client ^&^& npm run dev
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.

pause
