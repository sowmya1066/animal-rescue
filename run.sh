#!/bin/bash

echo "🐕 Starting Stray Dog Detection System..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed"
    echo "Please install Python 3.8 or higher"
    exit 1
fi

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
    if [ $? -ne 0 ]; then
        echo "❌ Failed to create virtual environment"
        exit 1
    fi
fi

# Activate virtual environment
echo "🔄 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Initialize database
echo "🗄️ Initializing database..."
python3 -c "from app import app, db; app.app_context().push(); db.create_all()"
if [ $? -ne 0 ]; then
    echo "❌ Failed to initialize database"
    exit 1
fi

# Start the application
echo "🚀 Starting application..."
echo
echo "✅ Application is starting..."
echo "🌐 Open your browser and go to: http://localhost:5000"
echo
echo "Press Ctrl+C to stop the application"
echo

python3 app.py
