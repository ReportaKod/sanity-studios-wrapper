# 🔧 Studio Setup Guide

This guide will help you configure the shared Sanity Studio with your actual project IDs.

## 📋 What You Need

You mentioned you have environment variables for both projects. You'll need:

1. **Blog Project ID** (from your blog-koffi-reportakod project)
2. **Els Togo Project ID** (from your els-togo-v2 project)
3. **Sanity API tokens** (read and write access)

## 🚀 Step 1: Configure the Studio

Run the configuration script:

```bash
./configure-studio.sh
```

This will create a `.env.local` file in the studio directory.

## 🔧 Step 2: Edit Environment Variables

Open `studio/.env.local` and replace the placeholder values:

```env
# Replace these with your actual values:

# Main Studio Project (use either project ID)
SANITY_STUDIO_PROJECT_ID=your-actual-main-project-id
SANITY_STUDIO_DATASET=development

# Blog Koffi Reportakod Project
NEXT_PUBLIC_SANITY_PROJECT_ID=your-actual-blog-project-id
NEXT_PUBLIC_SANITY_DATASET=development

# Els Togo V2 Project  
NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID=your-actual-els-togo-project-id
NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET=development
```

## 🎯 Step 3: Start the Studio

```bash
cd studio
pnpm dev
```

## 🌐 Step 4: Access the Studio

Open `http://localhost:3333` in your browser.

You should see:
- A dropdown in the top navigation
- Two workspaces: 🌍 Blog and 🍽️ Els Togo
- Each workspace shows the schemas for that project

## 🔍 Step 5: Test the Workspaces

### Blog Workspace
- Switch to "Blog Koffi Reportakod" workspace
- You'll see: Post, Author, Theme, Settings, Header schemas
- Any content you create goes to your blog's development dataset

### Els Togo Workspace  
- Switch to "Els Togo V2" workspace
- You'll see: Post, Author, Settings schemas
- Any content you create goes to your els-togo's development dataset

## ✅ What This Achieves

1. **Single Studio Interface** - One place to manage both projects
2. **Data Separation** - Each workspace connects to its own project
3. **Development Safety** - Using development datasets, no production impact
4. **Easy Switching** - Dropdown to switch between projects
5. **Consistent Experience** - Same UI for both projects

## 🔄 How It Works

- **Blog workspace** → Your blog project's development dataset
- **Els Togo workspace** → Your els-togo project's development dataset
- **Studio interface** → Manages both projects from one place
- **Content creation** → Stored in the correct project's dataset

## 🚨 Important Notes

- **Development Only** - Currently using development datasets
- **Safe Testing** - Won't affect your production data
- **Easy Rollback** - Can always go back to individual studios
- **Gradual Migration** - Can test one project at a time

## 🆘 Troubleshooting

If you encounter issues:

1. **Check project IDs** - Make sure they're correct in `.env.local`
2. **Verify datasets exist** - Ensure development datasets exist in your projects
3. **Check browser console** - Look for any error messages
4. **Verify API access** - Make sure your tokens have the right permissions

## 🎉 Next Steps

Once the studio is working:

1. **Test content creation** in both workspaces
2. **Update your Next.js projects** to use the shared studio
3. **Deploy to production** when ready
4. **Switch to production datasets** when ready

This gives you centralized content management while keeping your projects completely separate!
