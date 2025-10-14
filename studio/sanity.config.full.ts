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
    title: 'Blog Koffi Reportakod',
    subtitle: 'News and Blog Content Management',
    icon: () => '🌍',
    studio: {
      components: {
        layout: (props) => {
          // Inject custom CSS for blog workspace
          if (typeof document !== 'undefined') {
            const styleId = 'blog-studio-theme';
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
                .dataset-indicator {
                  position: fixed;
                  bottom: 20px;
                  left: 20px;
                  z-index: 1000;
                  padding: 6px 12px;
                  border-radius: 20px;
                  font-size: 12px;
                  font-weight: 600;
                  text-transform: uppercase;
                  letter-spacing: 0.5px;
                  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
                }
                .dataset-indicator.development {
                  background: #fef3c7;
                  color: #92400e;
                  border: 1px solid #f59e0b;
                }
                .dataset-indicator.production {
                  background: #dcfce7;
                  color: #166534;
                  border: 1px solid #22c55e;
                }
              `;
              document.head.appendChild(style);
            }
          }
          // Add dataset indicator after rendering
          const result = props.renderDefault(props);
          
          // Add dataset indicator to the DOM
          setTimeout(() => {
            const existingIndicator = document.querySelector('.dataset-indicator-blog');
            if (existingIndicator) existingIndicator.remove();
            
            const indicator = document.createElement('div');
            indicator.className = `dataset-indicator dataset-indicator-blog ${blogApiConfig.dataset}`;
            indicator.textContent = blogApiConfig.dataset;
            document.body.appendChild(indicator);
          }, 100);
          
          return result;
        }
      }
    },
    schema: {
      types: blogSchemas,
    },
          plugins: [
            structureTool({ structure: pageStructure(blogSchemas.filter(schema => schema.name === 'blogSettings' || schema.name === 'header')) }),
            singletonPlugin(blogSchemas.filter(schema => schema.name === 'blogSettings' || schema.name === 'header').map(schema => schema.name)),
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
    title: 'Els Togo V2',
    subtitle: 'Association Content Management',
    icon: () => '🌍',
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
                .dataset-indicator {
                  position: fixed;
                  bottom: 20px;
                  left: 20px;
                  z-index: 1000;
                  padding: 6px 12px;
                  border-radius: 20px;
                  font-size: 12px;
                  font-weight: 600;
                  text-transform: uppercase;
                  letter-spacing: 0.5px;
                  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
                }
                .dataset-indicator.development {
                  background: #fef3c7;
                  color: #92400e;
                  border: 1px solid #f59e0b;
                }
                .dataset-indicator.production {
                  background: #dcfce7;
                  color: #166534;
                  border: 1px solid #22c55e;
                }
              `;
              document.head.appendChild(style);
            }
          }
          // Add dataset indicator after rendering
          const result = props.renderDefault(props);
          
          // Add dataset indicator to the DOM
          setTimeout(() => {
            const existingIndicator = document.querySelector('.dataset-indicator-els-togo');
            if (existingIndicator) existingIndicator.remove();
            
            const indicator = document.createElement('div');
            indicator.className = `dataset-indicator dataset-indicator-els-togo ${elsTogoApiConfig.dataset}`;
            indicator.textContent = elsTogoApiConfig.dataset;
            document.body.appendChild(indicator);
          }, 100);
          
          return result;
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
