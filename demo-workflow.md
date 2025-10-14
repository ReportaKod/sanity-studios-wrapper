# 🎯 Demo Workflow: Multi-Workspace Sanity Studio

This guide will show you exactly how the shared Sanity Studio system works with your two existing projects.

## 🏗️ Current Setup

You have:
- **blog-koffi-reportakod** - Next.js project with Sanity (separate git repo)
- **els-togo-v2** - Next.js project with Sanity (separate git repo)
- **studio** - New shared Sanity Studio with multiple workspaces

## 🚀 Step-by-Step Demo

### Step 1: Configure Environment Variables

First, you need to set up the environment variables for the shared studio. You'll need to:

1. **Copy the example environment file:**
   ```bash
   cd studio
   cp env.local.example .env.local
   ```

2. **Edit `.env.local` with your actual Sanity project IDs:**
   ```env
   # Replace these with your actual project IDs from your existing .env files
   SANITY_STUDIO_PROJECT_ID=your-main-studio-project-id
   SANITY_STUDIO_DATASET=development
   
   # Blog project (from your blog-koffi-reportakod/.env)
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-blog-project-id
   NEXT_PUBLIC_SANITY_DATASET=development
   
   # Els Togo project (from your els-togo-v2/.env)
   NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID=your-els-togo-project-id
   NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET=development
   ```

### Step 2: Start the Shared Studio

```bash
cd studio
pnpm dev
```

This will start the studio at `http://localhost:3333`

### Step 3: See the Multi-Workspace Interface

When you open `http://localhost:3333`, you'll see:

1. **Workspace Dropdown** in the top navigation
2. **Two Workspaces Available:**
   - 🌍 **Blog Koffi Reportakod** (`/blog`)
   - 🍽️ **Els Togo V2** (`/els-togo`)

### Step 4: Test Each Workspace

#### Blog Workspace (`/blog`)
- Contains all your blog schemas (Post, Author, Theme, Settings, etc.)
- Uses your blog project's Sanity project ID
- Connected to `development` dataset

#### Els Togo Workspace (`/els-togo`)
- Contains your restaurant schemas (Post, Author, Settings)
- Uses your els-togo project's Sanity project ID
- Connected to `development` dataset

### Step 5: Test Content Creation

1. **Switch to Blog workspace**
2. **Create a new Post** - this will be stored in your blog's development dataset
3. **Switch to Els Togo workspace**
4. **Create a new Post** - this will be stored in your els-togo's development dataset

### Step 6: Verify Data Separation

The content you create in each workspace is completely separate:
- Blog content → Blog project's development dataset
- Els Togo content → Els Togo project's development dataset

## 🔄 How It Works

### 1. **Single Studio, Multiple Projects**
- One Sanity Studio interface
- Connects to multiple Sanity projects
- Each workspace manages its own project's content

### 2. **Workspace Switching**
- Dropdown in studio navigation
- Each workspace has its own schemas and data
- Visual distinction with different icons and colors

### 3. **Data Isolation**
- Blog workspace → Blog project's dataset
- Els Togo workspace → Els Togo project's dataset
- No data mixing between projects

### 4. **Development vs Production**
- Currently configured for `development` datasets
- Safe to test without affecting production data
- Easy to switch to production datasets later

## 🎯 Benefits You'll See

1. **Centralized Management** - One place to manage all content
2. **Project Separation** - Each project's data stays separate
3. **Consistent Interface** - Same UI for both projects
4. **Easy Switching** - Quick workspace switching
5. **Safe Testing** - Using development datasets

## 🔧 Next Steps After Demo

Once you've tested the system:

1. **Update your Next.js projects** to connect to the shared studio
2. **Deploy the studio** to production
3. **Configure production datasets** when ready
4. **Set up custom domains** for each project

## 🚨 Important Notes

- **Development Only** - Currently using development datasets
- **No Production Impact** - Your production data is safe
- **Easy Rollback** - Can always go back to individual studios
- **Gradual Migration** - Can migrate one project at a time

## 📞 Need Help?

If you encounter any issues:
1. Check that your project IDs are correct in `.env.local`
2. Ensure your Sanity projects exist and are accessible
3. Verify that development datasets exist in your projects
4. Check the browser console for any errors

This system gives you the best of both worlds: centralized content management while maintaining complete separation between your projects!
