'use client'

/**
 * Configuration for the standalone Sanity Studio, deployed with `npm run studio:deploy`
 * to https://<studioHost>.sanity.studio.
 *
 * Deliberately NOT embedded in the Next app: hosting the Studio on the
 * marketing domain would require allowing credentialed CORS there, which grants
 * Studio-level access to anything running on that origin. Keeping it on
 * sanity.studio means an XSS on the landing page can't reach the content.
 */

import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import {apiVersion, dataset, projectId} from './src/sanity/env'
import {schema} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'

export default defineConfig({
  projectId,
  dataset,
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  schema,
  plugins: [
    structureTool({structure}),
    // Vision is for querying with GROQ from inside the Studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({defaultApiVersion: apiVersion}),
  ],
})
