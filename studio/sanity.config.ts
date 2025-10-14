import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash'
import { assistWithPresets } from './plugins/assist'
import { pageStructure, singletonPlugin } from './plugins/settings'

// Import schemas from both projects
import { blogSchemas } from './schemas/blog'
import { elsTogoSchemas } from './schemas/els-togo'

// Import API configurations
import { blogApiConfig, elsTogoApiConfig } from './lib/api'

export default defineConfig([
  // Blog Koffi Reportakod Workspace
  {
    projectId: blogApiConfig.projectId,
    dataset: blogApiConfig.dataset,
    name: 'blog-workspace',
    basePath: '/blog',
    title: `Blog Koffi Reportakod ${blogApiConfig.dataset === 'development' ? '🔧 DEV' : '🚀 PROD'}`,
    subtitle: 'News and Blog Content Management',
    icon: () => '🟢',
    studio: {
      components: {
        layout: (props) => {
          // Inject custom CSS for blog workspace
          if (typeof document !== 'undefined') {
            const styleId = 'blog-studio-theme-v2';
            if (!document.getElementById(styleId)) {
              const style = document.createElement('style');
              style.id = styleId;
              style.textContent = `
                :root {
                  --brand-primary: #439c47;
                  --brand-secondary: #111827;
                  --brand-accent: #f59e0b;
                }
                [data-sanity] {
                  font-family: 'Josefin Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                }
              `;
              document.head.appendChild(style);
            }
            
            // Simple approach - just rely on CSS
          }
          return props.renderDefault(props);
        }
      }
    },
    schema: {
      types: blogSchemas,
    },
    plugins: [
      structureTool({ structure: pageStructure(blogSchemas.filter(schema => schema.name === 'settings' || schema.name === 'header')) }),
      singletonPlugin(blogSchemas.filter(schema => schema.name === 'settings' || schema.name === 'header').map(schema => schema.name)),
      unsplashImageAsset(),
      ...(assistWithPresets() ? [assistWithPresets()!] : []),
      ...(process.env.NODE_ENV === 'development' ? [visionTool({ defaultApiVersion: blogApiConfig.apiVersion })] : []),
    ],
  },
  // Els Togo V2 Workspace
  {
    projectId: elsTogoApiConfig.projectId,
    dataset: elsTogoApiConfig.dataset,
    name: 'els-togo-workspace',
    basePath: '/els-togo',
    title: `Els Togo V2 ${elsTogoApiConfig.dataset === 'development' ? '🔧 DEV' : '🚀 PROD'}`,
    subtitle: 'Association Content Management',
    icon: () => '🔴',
    studio: {
      components: {
        layout: (props) => {
          // Inject custom CSS for els-togo workspace
          if (typeof document !== 'undefined') {
            const styleId = 'els-togo-studio-theme';
            if (!document.getElementById(styleId)) {
              const style = document.createElement('style');
              style.id = styleId;
              style.textContent = `
                :root {
                  --brand-primary: #dc2626;
                  --brand-secondary: #1f2937;
                  --brand-accent: #f59e0b;
                }
                [data-sanity] {
                  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                }
              `;
              document.head.appendChild(style);
            }
          }
          return props.renderDefault(props);
        }
      }
    },
    schema: {
      types: elsTogoSchemas,
    },
    plugins: [
      structureTool({ 
        structure: pageStructure(elsTogoSchemas.filter(schema => schema.name === 'elsTogoSettings')) 
      }),
      singletonPlugin(elsTogoSchemas.filter(schema => schema.name === 'elsTogoSettings').map(schema => schema.name)),
      unsplashImageAsset(),
      ...(assistWithPresets() ? [assistWithPresets()!] : []),
      ...(process.env.NODE_ENV === 'development' ? [visionTool({ defaultApiVersion: elsTogoApiConfig.apiVersion })] : []),
    ],
  },
])
