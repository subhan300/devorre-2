// Sanity schema: one marketing item (video or tip) shown in the
// "Latest from Devvore" section on devvore.com.
// In Sanity Studio: create a "Marketing Item", upload the video file,
// add title + caption, set Order (1 = first), then Publish.
export default {
  name: "marketingItem",
  title: "Marketing Item",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Video", value: "video" },
          { title: "Tip (text card)", value: "tip" },
        ],
        layout: "radio",
      },
      initialValue: "video",
    },
    {
      name: "caption",
      title: "Caption / description",
      type: "text",
      rows: 3,
    },
    {
      name: "videoFile",
      title: "Video file (upload MP4 here)",
      type: "file",
      options: { accept: "video/*" },
    },
    {
      name: "videoUrl",
      title: "Video URL (alternative to upload, e.g. Vercel Blob)",
      type: "string",
    },
    {
      name: "posterImage",
      title: "Poster image (shown before play)",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "posterUrl",
      title: "Poster image URL (alternative to upload)",
      type: "string",
    },
    {
      name: "date",
      title: "Date label (e.g. Dec 19, 2026)",
      type: "string",
    },
    {
      name: "order",
      title: "Order (1 = shown first)",
      type: "number",
      initialValue: 1,
    },
  ],
  orderings: [
    {
      title: "Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
}
