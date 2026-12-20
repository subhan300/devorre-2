// Seeds the 3 starter blog posts into Sanity as published Blog Post docs.
// Usage: SANITY_WRITE_TOKEN=<editor token> node scripts/seed-blog.mjs
// Safe to re-run: documents use fixed IDs and are created-or-replaced.
// Delete the token in Sanity after seeding.
import { starterBlogPosts } from "./seed-blog-data.mjs"

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f"
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
const token = process.env.SANITY_WRITE_TOKEN
if (!token) {
  console.error("Set SANITY_WRITE_TOKEN (Editor token) and re-run.")
  process.exit(1)
}

const mutations = starterBlogPosts.map((post) => ({
  createOrReplace: {
    _id: `blogPost-${post.slug}`,
    _type: "blogPost",
    title: post.title,
    slug: { _type: "slug", current: post.slug },
    excerpt: post.excerpt,
    author: post.author,
    publishedAt: post.publishedAt,
    category: post.category,
    tags: post.tags,
    body: post.body.map((b, i) => ({ ...b, _key: `b${i}` })),
  },
}))

const res = await fetch(
  `https://${projectId}.api.sanity.io/v2024-01-01/data/mutate/${dataset}`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ mutations }),
  }
)
const json = await res.json()
if (!res.ok) {
  console.error("Seed failed:", JSON.stringify(json))
  process.exit(1)
}
console.log(`Seeded ${mutations.length} blog posts.`)
