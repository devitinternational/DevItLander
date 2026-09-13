/**
* This configuration file lets you run `$ sanity [command]` in this folder
* Go to https://www.sanity.io/docs/cli to learn more.
**/
import { defineCliConfig } from 'sanity/cli'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

export default defineCliConfig({
  api: { projectId, dataset },
  // Deployed Studio URL: https://devit.sanity.studio
  studioHost: 'devit',
  // Pinned so `npm run studio:deploy` never re-prompts for the application id.
  deployment: { appId: 'r2hzavfuf91gcbk1ccev0upw' },
})
