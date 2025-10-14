#!/bin/bash

# Configure Shared Sanity Studio with your actual project IDs
echo "🔧 Configuring Shared Sanity Studio with your project IDs..."

# Check if we're in the right directory
if [ ! -d "studio" ]; then
    echo "❌ Error: Please run this script from the koffi-studios root directory"
    exit 1
fi

# Navigate to studio directory
cd studio

# Create .env.local file
echo "📝 Creating .env.local file..."

cat > .env.local << 'EOF'
# Shared Sanity Studio Configuration
# Replace the values below with your actual project IDs

# Main Studio Project (you can use either project ID as the main one)
SANITY_STUDIO_PROJECT_ID=your-main-project-id
SANITY_STUDIO_DATASET=development

# Blog Koffi Reportakod Project
NEXT_PUBLIC_SANITY_PROJECT_ID=your-blog-project-id
NEXT_PUBLIC_SANITY_DATASET=development
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_SANITY_STUDIO_URL=http://localhost:3333

# Els Togo V2 Project
NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID=your-els-togo-project-id
NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET=development
NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL=http://localhost:3333
EOF

echo "✅ .env.local file created!"
echo ""
echo "🔧 Next steps:"
echo "1. Edit studio/.env.local with your actual project IDs"
echo "2. Replace the placeholder values with your real Sanity project IDs"
echo "3. Run 'pnpm dev' to start the studio"
echo ""
echo "📋 You need to replace these values:"
echo "   - your-main-project-id (can be either blog or els-togo project ID)"
echo "   - your-blog-project-id (from your blog project)"
echo "   - your-els-togo-project-id (from your els-togo project)"
echo ""
echo "🎯 After configuration, you can:"
echo "   - Start the studio: pnpm dev"
echo "   - Access at: http://localhost:3333"
echo "   - Switch between workspaces using the dropdown"
