import type { MetadataRoute } from "next"
import { getAllBlogPosts, getAllCaseStudies } from "@/lib/sanity"

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://devvore.com"
  let posts: Awaited<ReturnType<typeof getAllBlogPosts>> = []
  try {
    posts = await getAllBlogPosts()
  } catch {
    posts = []
  }
  let cases: Awaited<ReturnType<typeof getAllCaseStudies>> = []
  try { cases = await getAllCaseStudies() } catch { cases = [] }
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/work`, changeFrequency: "weekly", priority: 0.8 },
    ...cases.map((c) => ({ url: `${base}/work/${c.slug}`, lastModified: c.publishedAt ? new Date(c.publishedAt) : undefined, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${base}/blog`, changeFrequency: "daily", priority: 0.8 },
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
