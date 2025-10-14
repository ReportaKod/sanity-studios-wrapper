// API configuration for both projects
// Each project can have its own dataset while sharing the same Sanity project
const sharedProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id'

// Blog-specific dataset configuration
const blogDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || 'development'

// Els Togo-specific dataset configuration
const elsTogoDataset = process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_DATASET || process.env.SANITY_STUDIO_ELS_TOGO_DATASET || 'development'

export const blogApiConfig = {
  projectId: sharedProjectId,
  dataset: blogDataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || '/studio',
  useCdn: process.env.NODE_ENV === 'production',
}

export const elsTogoApiConfig = {
  projectId: sharedProjectId, // Same project as blog
  dataset: elsTogoDataset, // Can be different dataset from blog
  apiVersion: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_API_VERSION || '2024-01-01',
  studioUrl: process.env.NEXT_PUBLIC_ELS_TOGO_SANITY_STUDIO_URL || '/studio',
  useCdn: process.env.NODE_ENV === 'production',
}
