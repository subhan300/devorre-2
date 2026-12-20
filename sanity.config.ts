import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { presentationTool } from "sanity/presentation"
import { schemaTypes } from "./sanity/schemas"

// Sanity Studio for devvore.com — open https://devvore.com/studio
// and sign in with the same Google account used for sanity.io/manage.
// The Presentation tool shows a live preview of the website inside Studio:
// edit a document on the left, see the unpublished result on the right
// (click the preview refresh icon after editing), then Publish when happy.
export default defineConfig({
  name: "devvore",
  title: "Devvore CMS",
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [
    structureTool(),
    presentationTool({
      previewUrl: {
        origin: "https://devvore.com",
        previewMode: { enable: "/api/draft", disable: "/api/draft/disable" },
      },
      resolve: {
        mainDocuments: [
          { route: "/", filter: `_type == "siteContent"` },
          { route: "/blog", filter: `_type == "blogPost"` },
          {
            route: "/blog/:slug",
            filter: `_type == "blogPost" && slug.current == $slug`,
            params: ({ params }: any) => ({ slug: params.slug }),
          },
        ],
        locations: {
          siteContent: { select: { title: "heroTitle" }, resolve: () => ({ locations: [{ title: "Homepage", href: "/" }] }) },
          marketingItem: { select: { title: "title" }, resolve: (doc: any) => ({ locations: [{ title: doc?.title || "Marketing", href: "/#marketing" }] }) },
          blogPost: {
            select: { title: "title", slug: "slug.current" },
            resolve: (doc: any) => ({ locations: doc?.slug ? [{ title: doc.title || "Blog post", href: `/blog/${doc.slug}` }, { title: "Blog", href: "/blog" }] : [{ title: "Blog", href: "/blog" }] }),
          },
        },
      },
    }),
  ],
  schema: { types: schemaTypes },
})
