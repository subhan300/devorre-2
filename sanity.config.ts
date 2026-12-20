import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { schemaTypes } from "./sanity/schemas"

// Sanity Studio for devvore.com — open https://devvore.com/studio
// and sign in with the same Google account used for sanity.io/manage.
export default defineConfig({
  name: "devvore",
  title: "Devvore CMS",
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
})
