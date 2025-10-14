// Simple script to test Sanity connection and see what's in the dataset
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'ds7w4i35',
  dataset: process.env.SANITY_STUDIO_DATASET || 'development',
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN
})

async function debugConnection() {
  try {
    console.log('🔍 Testing Sanity connection...')
    console.log('Project ID:', process.env.SANITY_STUDIO_PROJECT_ID || 'ds7w4i35')
    console.log('Dataset:', process.env.SANITY_STUDIO_DATASET || 'development')
    
    // Test basic connection
    const info = await client.fetch('*[_type == "sanity.projectSettings"][0]')
    console.log('✅ Connection successful!')
    console.log('Project info:', info)
    
    // List all document types
    const types = await client.fetch('array::unique(*[_type != null]._type)')
    console.log('📋 Document types in dataset:', types)
    
    // Count documents by type
    for (const type of types) {
      const count = await client.fetch(`count(*[_type == "${type}"])`)
      console.log(`  - ${type}: ${count} documents`)
    }
    
    // Check for specific problematic IDs from the error
    const problematicIds = [
      "9e39d1c1-0151-4b4b-94f9-f797787cef4d",
      "fb953a49-55bd-496b-90b3-348cb95c58d8",
      "14bc926f-5095-4248-959e-49e848feba03"
    ]
    
    console.log('\n🔍 Checking for problematic document IDs...')
    for (const id of problematicIds) {
      const doc = await client.fetch(`*[_id == "${id}"][0]`)
      console.log(`  - ${id}: ${doc ? 'EXISTS' : 'NOT FOUND'}`)
    }
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
    if (error.message.includes('401')) {
      console.error('🔑 Authentication issue - check your API token')
    } else if (error.message.includes('404')) {
      console.error('📁 Dataset not found - check your dataset name')
    }
  }
}

debugConnection()
