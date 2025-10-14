# Koffi Studios - Multi-Project Sanity Studio

This repository contains a shared Sanity Studio setup with multiple workspaces for managing content across different Next.js projects.

## 🏗️ Project Structure

```
koffi-studios/
├── studio/                    # Shared Sanity Studio with multiple workspaces
│   ├── schemas/
│   │   ├── blog/             # Blog Koffi Reportakod schemas
│   │   └── els-togo/         # Els Togo V2 schemas
│   ├── plugins/              # Shared plugins
│   ├── lib/                  # API configurations
│   └── sanity.config.ts      # Multi-workspace configuration
├── blog-koffi-reportakod/    # Next.js blog project (separate git repo)
├── els-togo-v2/             # Next.js restaurant project (separate git repo)
└── README.md
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install studio dependencies
cd studio
npm install
# or
pnpm install
```

### 2. Environment Setup

Copy the environment example file and configure your Sanity projects:

```bash
cd studio
cp env.example .env.local
```

Edit `.env.local` with your actual Sanity project IDs and datasets:

```env
# Blog Koffi Reportakod Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your-blog-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_SANITY_STUDIO_URL=/studio

# Els Togo V2 Sanity Configuration
NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID=your-els-togo-project-id
NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET=production
NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION=2024-01-01
NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL=/studio

# Sanity Studio Configuration
SANITY_STUDIO_PROJECT_ID=your-main-project-id
SANITY_STUDIO_DATASET=production
```

### 3. Run the Studio

```bash
cd studio
npm run dev
# or
pnpm dev
```

The studio will be available at `http://localhost:3333` with workspace switching in the navigation.

## 🎯 Workspaces

### Blog Koffi Reportakod Workspace
- **Path**: `/blog`
- **Icon**: 🌍
- **Purpose**: News and blog content management
- **Schemas**: Post, Author, Theme, Settings, Header, YouTube, Parameters

### Els Togo V2 Workspace
- **Path**: `/els-togo`
- **Icon**: 🍽️
- **Purpose**: Restaurant and cooking content management
- **Schemas**: Post, Author, Settings

## 🔧 Configuration

### Adding New Workspaces

To add a new workspace, update `studio/sanity.config.ts`:

```typescript
export default defineConfig([
  // Existing workspaces...
  {
    projectId: 'new-project-id',
    dataset: 'production',
    name: 'new-workspace',
    basePath: '/new-workspace',
    title: 'New Workspace',
    subtitle: 'Description',
    icon: () => '🆕',
    schema: {
      types: newWorkspaceSchemas,
    },
    plugins: [
      // Your plugins here
    ],
  },
])
```

### Customizing Schemas

Each workspace has its own schema directory:
- `studio/schemas/blog/` - Blog schemas
- `studio/schemas/els-togo/` - Els Togo schemas

Add new schemas by creating TypeScript files in the appropriate directory and exporting them from the `index.ts` file.

## 🚀 Deployment

### Deploy Studio

```bash
cd studio
npm run build
npm run deploy
```

### Environment Variables for Production

Make sure to set the following environment variables in your deployment platform:

- `SANITY_STUDIO_PROJECT_ID`
- `SANITY_STUDIO_DATASET`
- `NEXT_PUBLIC_SANITY_PROJECT_ID` (for blog)
- `NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID` (for els-togo)

## 📝 Usage in Next.js Projects

### Blog Koffi Reportakod

Update your Next.js project to use the shared studio:

```typescript
// In your Next.js app
import { createClient } from 'next-sanity'
import { blogApiConfig } from '../studio/lib/api'

const client = createClient(blogApiConfig)
```

### Els Togo V2

```typescript
// In your Next.js app
import { createClient } from 'next-sanity'
import { elsTogoApiConfig } from '../studio/lib/api'

const client = createClient(elsTogoApiConfig)
```

## 🛠️ Development

### Adding New Schemas

1. Create schema file in appropriate directory (`studio/schemas/[workspace]/`)
2. Export from `index.ts`
3. Add to workspace configuration in `sanity.config.ts`

### Customizing Workspace Themes

Each workspace can have custom styling by modifying the `studio.components.layout` function in `sanity.config.ts`.

## 📚 Resources

- [Sanity Studio Workspaces Documentation](https://www.sanity.io/docs/studio/workspaces)
- [Sanity Studio Configuration](https://www.sanity.io/docs/studio/configuration)
- [Next.js with Sanity](https://www.sanity.io/guides/nextjs-app-router-live-preview)

## 🤝 Contributing

1. Make changes to schemas or configuration
2. Test in development mode
3. Update documentation if needed
4. Deploy to production

## 📄 License

This project is part of Koffi Studios. All rights reserved.
