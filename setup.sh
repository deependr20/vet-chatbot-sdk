#!/bin/bash

# Veterinary Chatbot SDK - Setup Script
# Automates initial setup of both frontend and backend

set -e

echo "================================"
echo "Vet Chatbot SDK - Setup Script"
echo "================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 14+ first."
    exit 1
fi

echo "✓ Node.js $(node -v) detected"
echo ""

# Backend setup
echo "Setting up backend..."
cd backend

if [ ! -f ".env" ]; then
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your credentials"
fi

echo "Installing backend dependencies..."
npm install

echo "✓ Backend setup complete"
echo ""
cd ..

# Frontend setup
echo "Setting up frontend..."
cd frontend

echo "Installing frontend dependencies..."
npm install

echo "✓ Frontend setup complete"
echo ""
cd ..

# Summary
echo "================================"
echo "✓ Setup Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your:"
echo "   - MONGODB_URI (local or Atlas)"
echo "   - GEMINI_API_KEY"
echo ""
echo "2. Start backend: cd backend && npm run dev"
echo "3. Start frontend: cd frontend && npm start"
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "For more info, see README.md"
