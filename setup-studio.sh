#!/bin/bash

# Koffi Studios - Sanity Studio Setup Script
echo "🚀 Setting up Koffi Studios Sanity Studio with multiple workspaces..."

# Check if we're in the right directory
if [ ! -d "studio" ]; then
    echo "❌ Error: Please run this script from the koffi-studios root directory"
    exit 1
fi

# Navigate to studio directory
cd studio

# Install dependencies
echo "📦 Installing dependencies..."
if command -v pnpm &> /dev/null; then
    pnpm install
elif command -v npm &> /dev/null; then
    npm install
else
    echo "❌ Error: Neither pnpm nor npm found. Please install Node.js and a package manager."
    exit 1
fi

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local from example..."
    cp env.example .env.local
    echo "⚠️  Please edit .env.local with your actual Sanity project IDs and datasets"
else
    echo "✅ .env.local already exists"
fi

# Generate TypeScript types
echo "🔧 Generating TypeScript types..."
if command -v pnpm &> /dev/null; then
    pnpm run typegen
elif command -v npm &> /dev/null; then
    npm run typegen
fi

echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Edit studio/.env.local with your Sanity project IDs"
echo "2. Run 'cd studio && npm run dev' to start the studio"
echo "3. Access the studio at http://localhost:3333"
echo ""
echo "📚 Workspaces available:"
echo "   - Blog Koffi Reportakod: http://localhost:3333/blog"
echo "   - Els Togo V2: http://localhost:3333/els-togo"
echo ""
echo "🔗 For more information, see README.md"
