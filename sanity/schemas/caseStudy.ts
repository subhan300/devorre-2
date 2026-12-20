// Sanity schema: Denovers-style case study shown at devvore.com/work.
// Studio: create "Case Study", fill problem -> what we did (chapters) ->
// outcome, then Publish. Only real work, no invented numbers or results.
const chapter = {
  name: "chapter", title: "Chapter", type: "object",
  fields: [
    { name: "heading", title: "Heading", type: "string" },
    { name: "body", title: "Story", type: "text", rows: 5 },
    { name: "image", title: "Chapter image", type: "image", options: { hotspot: true } },
    { name: "imageUrl", title: "Chapter image URL (alternative)", type: "url" },
    { name: "videoUrl", title: "Chapter video URL (MP4)", type: "url" },
  ],
  preview: { select: { title: "heading" } },
}
export default {
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    { name: "title", title: "Outcome headline (plain words)", type: "string", validation: (R: any) => R.required() },
    { name: "slug", title: "Slug (click Generate)", type: "slug", options: { source: "title", maxLength: 96 }, validation: (R: any) => R.required() },
    { name: "clientName", title: "Business / client name", type: "string" },
    { name: "businessType", title: "Business type (e.g. Garage door company)", type: "string" },
    { name: "industry", title: "Industry", type: "string" },
    { name: "location", title: "Location", type: "string", initialValue: "Niagara, Ontario" },
    { name: "year", title: "Year", type: "string", initialValue: "2026" },
    { name: "excerpt", title: "Short summary (work list)", type: "text", rows: 3 },
    { name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true } },
    { name: "coverImageUrl", title: "Cover image URL (alternative)", type: "url" },
    { name: "isExample", title: "Example / scenario (not a real client story)", type: "boolean", initialValue: false },
    { name: "services", title: "What we did (scope list)", type: "array", of: [{ type: "string" }] },
    { name: "problem", title: "01 — The problem", type: "text", rows: 5 },
    { name: "chapters", title: "02 — What we did (chapters)", type: "array", of: [chapter] },
    { name: "outcome", title: "03 — The result (only real, checked results)", type: "text", rows: 5 },
    { name: "outcomeTiles", title: "Result tiles (label + value, real only)", type: "array", of: [{ name: "tile", title: "Tile", type: "object", fields: [{name:"value",title:"Value",type:"string"},{name:"label",title:"Label",type:"string"}], preview:{select:{title:"value",subtitle:"label"}} }] },
    { name: "testimonialQuote", title: "Testimonial quote (only with permission)", type: "text", rows: 3 },
    { name: "testimonialAuthor", title: "Testimonial author", type: "string" },
    { name: "liveUrl", title: "Live website URL", type: "url" },
    { name: "publishedAt", title: "Publish date", type: "datetime", initialValue: () => new Date().toISOString() },
    { name: "seoTitle", title: "SEO title (optional)", type: "string" },
    { name: "seoDescription", title: "SEO description (optional)", type: "text", rows: 2 },
  ],
  orderings: [{ title: "Publish date, newest first", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "businessType", media: "coverImage" } },
}
