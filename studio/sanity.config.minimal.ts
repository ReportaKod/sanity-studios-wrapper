import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

// Import API configurations
import { blogApiConfig } from './lib/api'

// Simple test schema
import testPost from './schemas/test-simple'

export default defineConfig([
  // Minimal test workspace
  {
    projectId: blogApiConfig.projectId,
    dataset: blogApiConfig.dataset,
    name: 'minimal-test',
    basePath: '/minimal',
    title: 'Minimal Test',
    subtitle: 'Simple test to debug connection issues',
    icon: () => '🧪',
    schema: {
      types: [testPost],
    },
    plugins: [
      structureTool(),
      process.env.NODE_ENV === 'development' && visionTool({ defaultApiVersion: blogApiConfig.apiVersion }),
    ].filter(Boolean),
  },
])
