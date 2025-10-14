// Shared Sanity configuration for all projects
// This can be installed as a package or copied to each project

const createClient = require('next-sanity').createClient

// Blog Koffi Reportakod Configuration
const blogConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || 'https://studio.yourdomain.com',
  useCdn: process.env.NODE_ENV === 'production',
}

// Els Togo V2 Configuration
const elsTogoConfig = {
  projectId: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION || '2024-01-01',
  studioUrl: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL || 'https://studio.yourdomain.com',
  useCdn: process.env.NODE_ENV === 'production',
}

// Create clients
const blogClient = createClient(blogConfig)
const elsTogoClient = createClient(elsTogoConfig)

module.exports = {
  blogConfig,
  elsTogoConfig,
  blogClient,
  elsTogoClient,
  // Helper function to get client by project type
  getClient: (projectType) => {
    switch (projectType) {
      case 'blog':
        return blogClient
      case 'els-togo':
        return elsTogoClient
      default:
        throw new Error(`Unknown project type: ${projectType}`)
    }
  }
}
