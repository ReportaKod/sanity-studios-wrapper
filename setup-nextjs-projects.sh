#!/bin/bash

# Setup Next.js projects to use shared Sanity Studio
echo "🔧 Setting up Next.js projects to use shared Sanity Studio..."

# Function to setup a project
setup_project() {
    local project_name=$1
    local project_dir=$2
    local project_type=$3
    
    echo "📁 Setting up $project_name..."
    
    if [ ! -d "$project_dir" ]; then
        echo "❌ Error: Project directory $project_dir not found"
        return 1
    fi
    
    # Copy shared config
    echo "📋 Copying shared Sanity configuration..."
    cp -r shared-sanity-config "$project_dir/lib/sanity-config"
    
    # Create environment file
    echo "📝 Creating environment file..."
    cat > "$project_dir/.env.local.example" << EOF
# Sanity Configuration for $project_name
NEXT_PUBLIC_SANITY_PROJECT_ID=your-$project_type-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_SANITY_STUDIO_URL=https://studio.yourdomain.com
EOF

    # Create updated sanity client
    echo "🔧 Creating updated Sanity client..."
    cat > "$project_dir/lib/sanity.ts" << EOF
import { createClient } from 'next-sanity'

const config = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
  studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL!,
  useCdn: process.env.NODE_ENV === 'production',
}

export const client = createClient(config)

// Helper function to get studio URL
export const getStudioUrl = () => {
  return process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333'
}

// Helper function to get workspace URL
export const getWorkspaceUrl = (workspace: string) => {
  const baseUrl = getStudioUrl()
  return \`\${baseUrl}/\${workspace}\`
}
EOF

    echo "✅ $project_name setup complete!"
    echo "   - Shared config copied to lib/sanity-config"
    echo "   - Environment file created: .env.local.example"
    echo "   - Updated Sanity client created: lib/sanity.ts"
    echo ""
}

# Setup both projects
setup_project "Blog Koffi Reportakod" "blog-koffi-reportakod" "blog"
setup_project "Els Togo V2" "els-togo-v2" "els-togo"

echo "🎉 All projects setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Copy .env.local.example to .env.local in each project"
echo "2. Update .env.local with your actual Sanity project IDs"
echo "3. Deploy the Sanity Studio: ./deploy-studio.sh"
echo "4. Deploy your Next.js projects to Vercel"
echo ""
echo "🔗 For detailed instructions, see PRODUCTION-DEPLOYMENT.md"
