// Sanity schema: editable site text. Create ONE "Site Content" document
// in Sanity Studio and fill only the fields you want to change.
// Empty fields keep the built-in website text.
export default {
  name: "siteContent",
  title: "Site Content (editable text)",
  type: "document",
  fields: [
    { name: "heroTitle", title: "Hero title (one line per line break)", type: "text", rows: 2 },
    { name: "heroSubtitle", title: "Hero subtitle", type: "text", rows: 2 },
    { name: "servicesTitle", title: "Services heading", type: "string" },
    {
      name: "servicesDescription",
      title: "Services description",
      type: "text",
      rows: 2,
    },
    { name: "ctaTitle", title: "Bottom call-to-action heading", type: "string" },
    {
      name: "ctaDescription",
      title: "Bottom call-to-action description",
      type: "text",
      rows: 2,
    },
  ],
}
