#!/bin/bash

# Deploy Sanity Studio to Vercel
echo "🚀 Deploying Koffi Studios Sanity Studio to production..."

# Check if we're in the right directory
if [ ! -d "studio" ]; then
    echo "❌ Error: Please run this script from the koffi-studios root directory"
    exit 1
fi

# Navigate to studio directory
cd studio

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if user is logged in to Vercel
if ! vercel whoami &> /dev/null; then
    echo "🔐 Please log in to Vercel..."
    vercel login
fi

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✅ Studio deployed successfully!"
echo ""
echo "🎯 Next steps:"
echo "1. Set up your custom domain in Vercel dashboard"
echo "2. Configure environment variables in Vercel dashboard"
echo "3. Update your Next.js projects with the studio URL"
echo ""
echo "📚 Environment variables to set in Vercel:"
echo "   - SANITY_STUDIO_PROJECT_ID"
echo "   - SANITY_STUDIO_DATASET"
echo "   - NEXT_PUBLIC_SANITY_PROJECT_ID"
echo "   - NEXT_PUBLIC_SANITY_DATASET"
echo "   - NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID"
echo "   - NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET"
