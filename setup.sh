#!/bin/bash

# SOLVER - Quick Start Script

echo "================================"
echo "🚀 SOLVER Marketing Agency Setup"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

echo "✓ Node.js version: $(node -v)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd server
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Dependencies already installed"
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚠️  Please update server/.env with your configuration"
fi

cd ..
echo "✓ Backend setup complete"
echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
cd client
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Dependencies already installed"
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✓ Frontend .env created"
fi

cd ..
echo "✓ Frontend setup complete"
echo ""

echo "================================"
echo "✅ Setup Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Update server/.env with your MongoDB URI and email credentials"
echo "2. Seed database: cd server && npm run seed"
echo "3. Start backend: cd server && npm run dev"
echo "4. In new terminal, start frontend: cd client && npm run dev"
echo ""
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo ""
