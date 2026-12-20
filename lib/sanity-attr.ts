import { createDataAttribute } from "next-sanity"

// Client-safe helper: builds data-sanity attributes so Presentation
// click-to-edit can map an element back to its Sanity field, even where
// stega encoding is lost (split lines, coalesce projections, etc.).
export function sanityAttr(id?: string, type?: string, path?: string) {
  if (!id || !type || !path) return undefined
  return createDataAttribute({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    baseUrl: "/studio",
    id, type, path,
  }).toString()
}
export const siteAttr = (content:any, path:string) =>
  sanityAttr(content?._id || "siteContent", "siteContent", path)
