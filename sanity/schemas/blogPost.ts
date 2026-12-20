// Sanity schema: one blog post shown at devvore.com/blog.
// In Sanity Studio: create a "Blog Post", write title, click Generate for
// the slug, add excerpt + body, then Publish. It appears on /blog within
// about a minute. Use the Presentation tab to preview before publishing.
export default {
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug (URL — click Generate)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "excerpt",
      title: "Excerpt (short summary shown on the blog list)",
      type: "text",
      rows: 3,
    },
    {
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "body",
      title: "Body",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet list", value: "bullet" },
            { title: "Numbered list", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [{ name: "href", title: "URL", type: "url" }],
              },
            ],
          },
        },
        { type: "image", options: { hotspot: true } },
      ],
    },
    {
      name: "postStyle",
      title: "Post style",
      type: "string",
      options: { list: [{title:"Daily tip (simple)",value:"tip"},{title:"Case-study style (Problem → What we did → Result → Lesson)",value:"caseStudy"}], layout: "radio" },
      initialValue: "tip",
    },
    { name: "problem", title: "Case style — The problem", type: "text", rows: 4, hidden: ({document}: any) => document?.postStyle !== "caseStudy" },
    { name: "whatWeDid", title: "Case style — What we did", type: "text", rows: 4, hidden: ({document}: any) => document?.postStyle !== "caseStudy" },
    { name: "result", title: "Case style — The result (real only, no invented numbers)", type: "text", rows: 4, hidden: ({document}: any) => document?.postStyle !== "caseStudy" },
    { name: "lesson", title: "Case style — The lesson for other businesses", type: "text", rows: 4, hidden: ({document}: any) => document?.postStyle !== "caseStudy" },
    {
      name: "author",
      title: "Author",
      type: "string",
      initialValue: "Devvore",
    },
    {
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    },
    {
      name: "category",
      title: "Category (e.g. Marketing Tips)",
      type: "string",
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    },
    {
      name: "seoTitle",
      title: "SEO title (optional — defaults to post title)",
      type: "string",
    },
    {
      name: "seoDescription",
      title: "SEO description (optional — defaults to excerpt)",
      type: "text",
      rows: 2,
    },
  ],
  orderings: [
    {
      title: "Publish date, newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
}
