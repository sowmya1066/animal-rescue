@echo off
echo 🐕 Starting Stray Dog Detection System...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python 3.8 or higher from https://python.org
    pause
    exit /b 1
)

REM Check if virtual environment exists
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo ❌ Failed to create virtual environment
        pause
        exit /b 1
    )
)

REM Activate virtual environment
echo 🔄 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo 📥 Installing dependencies...
echo Trying with specific versions first...
pip install -r requirements.txt
if errorlevel 1 (
    echo ⚠️  Specific versions failed, trying with latest compatible versions...
    pip install -r requirements-simple.txt
    if errorlevel 1 (
        echo ❌ Failed to install dependencies
        echo Please check your Python installation and internet connection
        pause
        exit /b 1
    )
)

REM Initialize database
echo 🗄️ Initializing database...
python -c "from app import app, db; app.app_context().push(); db.create_all()"
if errorlevel 1 (
    echo ❌ Failed to initialize database
    pause
    exit /b 1
)

REM Start the application
echo 🚀 Starting application...
echo.
echo ✅ Application is starting...
echo 🌐 Open your browser and go to: http://localhost:5000
echo.
echo Press Ctrl+C to stop the application
echo.

python app.py

pause
