import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-main-project-id',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
    token: process.env.SANITY_API_WRITE_TOKEN
  }
})
