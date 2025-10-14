import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

// Simple test schema
import testPost from './schemas/test-simple'

// Import API configurations
import { blogApiConfig } from './lib/api'

export default defineConfig([
  // Simple test workspace
  {
    projectId: blogApiConfig.projectId,
    dataset: blogApiConfig.dataset,
    name: 'test-workspace',
    basePath: '/test',
    title: 'Test Workspace',
    subtitle: 'Simple test to verify connection',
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
