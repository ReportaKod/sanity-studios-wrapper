# 🚀 Production Deployment Guide

This guide explains how to deploy the shared Sanity Studio to production and configure your Next.js projects to use it.

## 🏗️ Architecture Overview

```
Production Setup:
├── studio.yourdomain.com          # Sanity Studio (Vercel)
├── blog.yourdomain.com            # Blog Next.js (Vercel)
└── els-togo.yourdomain.com        # Els Togo Next.js (Vercel)
```

## 📋 Prerequisites

1. **Vercel Account** with CLI installed
2. **Sanity Projects** created in Sanity dashboard
3. **Custom Domain** for the studio (e.g., `studio.yourdomain.com`)

## 🚀 Step 1: Deploy Sanity Studio

### Option A: Using the Deploy Script

```bash
./deploy-studio.sh
```

### Option B: Manual Deployment

```bash
cd studio
vercel --prod
```

## ⚙️ Step 2: Configure Vercel Environment Variables

In your Vercel dashboard, set these environment variables for the studio:

```env
# Main Studio Project
SANITY_STUDIO_PROJECT_ID=your-main-studio-project-id
SANITY_STUDIO_DATASET=production

# Blog Koffi Reportakod Project
NEXT_PUBLIC_SANITY_PROJECT_ID=your-blog-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_SANITY_STUDIO_URL=https://studio.yourdomain.com

# Els Togo V2 Project
NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID=your-els-togo-project-id
NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET=production
NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL=https://studio.yourdomain.com
```

## 🌐 Step 3: Set Up Custom Domain

1. In Vercel dashboard, go to your studio project
2. Navigate to **Settings** → **Domains**
3. Add your custom domain: `studio.yourdomain.com`
4. Configure DNS records as instructed by Vercel

## 🔧 Step 4: Update Next.js Projects

### For Blog Koffi Reportakod

1. **Copy shared config** to your blog project:
   ```bash
   cp -r shared-sanity-config blog-koffi-reportakod/lib/sanity-config
   ```

2. **Update environment variables** in Vercel dashboard:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-blog-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
   NEXT_PUBLIC_SANITY_STUDIO_URL=https://studio.yourdomain.com
   ```

3. **Update your Sanity client** in the blog project:
   ```typescript
   // lib/sanity.ts
   import { createClient } from 'next-sanity'
   
   const config = {
     projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
     dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
     apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
     studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL!,
     useCdn: process.env.NODE_ENV === 'production',
   }
   
   export const client = createClient(config)
   ```

### For Els Togo V2

1. **Copy shared config** to your els-togo project:
   ```bash
   cp -r shared-sanity-config els-togo-v2/lib/sanity-config
   ```

2. **Update environment variables** in Vercel dashboard:
   ```env
   NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID=your-els-togo-project-id
   NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET=production
   NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION=2024-01-01
   NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL=https://studio.yourdomain.com
   ```

3. **Update your Sanity client** in the els-togo project:
   ```typescript
   // lib/sanity.ts
   import { createClient } from 'next-sanity'
   
   const config = {
     projectId: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID!,
     dataset: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET!,
     apiVersion: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION!,
     studioUrl: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL!,
     useCdn: process.env.NODE_ENV === 'production',
   }
   
   export const client = createClient(config)
   ```

## 🔄 Step 5: Update Studio Configuration

Update `studio/sanity.config.ts` to use production URLs:

```typescript
export default defineConfig([
  {
    // ... blog workspace config
    studio: {
      components: {
        layout: (props) => {
          // Update studio URL for production
          const studioUrl = process.env.NODE_ENV === 'production' 
            ? 'https://studio.yourdomain.com' 
            : 'http://localhost:3333'
          // ... rest of layout component
        }
      }
    }
  },
  // ... els-togo workspace config
])
```

## 🎯 Step 6: Deploy Next.js Projects

Deploy each Next.js project to Vercel with their respective domains:

1. **Blog Koffi Reportakod**: `blog.yourdomain.com`
2. **Els Togo V2**: `els-togo.yourdomain.com`

## 🔐 Step 7: Configure Sanity CORS

In your Sanity dashboard, configure CORS for your domains:

1. Go to **API** → **CORS Origins**
2. Add your domains:
   - `https://studio.yourdomain.com`
   - `https://blog.yourdomain.com`
   - `https://els-togo.yourdomain.com`

## ✅ Step 8: Test Production Setup

1. **Access Studio**: `https://studio.yourdomain.com`
2. **Test Workspace Switching**: Switch between blog and els-togo workspaces
3. **Test Content Creation**: Create content in each workspace
4. **Test Next.js Integration**: Verify content appears on your websites

## 🚨 Troubleshooting

### Common Issues:

1. **CORS Errors**: Make sure all domains are added to Sanity CORS settings
2. **Environment Variables**: Verify all environment variables are set correctly
3. **Domain Configuration**: Ensure DNS records are properly configured
4. **Build Errors**: Check that all dependencies are installed

### Debug Commands:

```bash
# Check Vercel deployment status
vercel ls

# Check environment variables
vercel env ls

# View deployment logs
vercel logs
```

## 📊 Monitoring

Set up monitoring for:
- Studio uptime
- Content API performance
- Build success rates
- Error rates

## 🔄 Updates and Maintenance

### Updating Schemas:
1. Update schemas in the studio
2. Deploy studio changes
3. Update TypeScript types in Next.js projects
4. Deploy Next.js projects

### Adding New Workspaces:
1. Add workspace config to `sanity.config.ts`
2. Create schema directory
3. Deploy studio
4. Update environment variables

## 📚 Resources

- [Vercel Deployment Guide](https://vercel.com/docs/deployments)
- [Sanity Studio Deployment](https://www.sanity.io/docs/deployment)
- [Next.js with Sanity](https://www.sanity.io/guides/nextjs-app-router-live-preview)
