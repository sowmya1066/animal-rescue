#!/bin/bash

echo "🚀 Setting up Next.js Frontend for Stray Dog Detection System..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js detected"
node --version

# Navigate to frontend directory
cd frontend

# Install dependencies
echo "📦 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create environment file
echo "🔧 Setting up environment..."
if [ ! -f .env.local ]; then
    echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
    echo "✅ Environment file created"
else
    echo "ℹ️  Environment file already exists"
fi

echo
echo "✅ Frontend setup completed successfully!"
echo
echo "To start the frontend:"
echo "  1. Make sure the Flask backend is running (python app.py)"
echo "  2. Run: cd frontend && npm run dev"
echo "  3. Open http://localhost:3000 in your browser"
echo
