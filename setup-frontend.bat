@echo off
echo 🚀 Setting up Next.js Frontend for Stray Dog Detection System...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed
    echo Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js detected
node --version

REM Navigate to frontend directory
cd frontend

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

REM Create environment file
echo 🔧 Setting up environment...
if not exist .env.local (
    echo NEXT_PUBLIC_API_URL=http://localhost:5000 > .env.local
    echo ✅ Environment file created
) else (
    echo ℹ️  Environment file already exists
)

echo.
echo ✅ Frontend setup completed successfully!
echo.
echo To start the frontend:
echo   1. Make sure the Flask backend is running (python app.py)
echo   2. Run: cd frontend && npm run dev
echo   3. Open http://localhost:3000 in your browser
echo.
pause
