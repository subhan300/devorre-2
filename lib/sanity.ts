// Sanity CMS integration (no extra packages needed — uses Sanity's HTTP API).
// Every section reads Sanity first and falls back to the built-in content in
// website-data/ when Sanity is empty or unreachable, so the site never breaks.
//
// Preview: when Next.js draft mode is on (enabled via /api/draft, used by the
// Studio Presentation tool) and SANITY_API_READ_TOKEN is set, queries fetch
// draft content (perspective=drafts, no cache) so unpublished edits are
// visible in preview only. Normal visitors always get published content.

import { draftMode } from "next/headers"
import { createClient } from "next-sanity"

export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f"
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production"

export const isSanityConfigured = Boolean(sanityProjectId)

export type MarketingPost = {
  _id?: string
  _type?: string
  type: "video" | "tip"
  title: string
  description: string
  videoUrl?: string
  posterUrl?: string
  date?: string
}

async function sanityQuery<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured) return null
  try {
    let isDraft = false
    try { isDraft = (await draftMode()).isEnabled } catch { isDraft = false }
    const readToken = process.env.SANITY_API_READ_TOKEN
    // Stega encoding (draft mode only) embeds invisible field mapping in
    // strings so Presentation click-to-edit overlays work. Public visitors
    // get clean published content, no stega in SEO/copy.
    const client = createClient({
      projectId: sanityProjectId, dataset: sanityDataset,
      apiVersion: "2024-01-01", useCdn: !isDraft,
      perspective: isDraft && readToken ? "drafts" : "published",
      token: isDraft ? readToken : undefined,
      stega: { enabled: isDraft, studioUrl: "/studio" },
    })
    const result = await client.fetch<T>(query, {}, isDraft
      ? { cache: "no-store" } : { next: { revalidate: 60 } })
    return result ?? null
  } catch { return null }
}

export async function getSanityMarketingPosts(): Promise<MarketingPost[] | null> {
  const query = `*[_type == "marketingItem"] | order(order asc, _createdAt desc) {
    _id, _type,
    "type": coalesce(type, "tip"),
    title,
    "description": coalesce(caption, ""),
    "videoUrl": coalesce(videoFile.asset->url, videoUrl),
    "posterUrl": coalesce(posterImage.asset->url, posterUrl),
    "date": coalesce(date, "")
  }`
  const posts = await sanityQuery<MarketingPost[]>(query)
  if (!posts || posts.length === 0) return null
  const valid = posts.filter((p) => p && p.title)
  return valid.length ? valid : null
}

export type LinkItem = { label?: string; href?: string }
export type SiteContent = {
  _id?: string
  _type?: string
  seoTitle?: string
  seoDescription?: string
  brandName?: string
  navLinks?: LinkItem[]
  headerCtaLabel?: string
  headerCtaLink?: string
  mobileContactLabel?: string
  mobileCtaLabel?: string
  heroBadge?: string
  heroTitle?: string
  heroSubtitle?: string
  heroSubtitleMobile?: string
  heroButtons?: { label?: string; link?: string; variant?: string; icon?: string }[]
  heroStats?: { number?: string; label?: string; color?: string }[]
  servicesBadge?: string
  servicesTitle?: string
  servicesDescription?: string
  services?: { title?: string; description?: string; buttonLabel?: string; link?: string }[]
  marketingBadge?: string
  marketingTitle?: string
  marketingDescription?: string
  marketingFooterPrefix?: string
  marketingFooterStrong?: string
  marketingFooterSuffix?: string
  featuresBadge?: string
  featuresTitle?: string
  featuresDescription?: string
  featureTabs?: {
    value?: string
    label?: string
    items?: { title?: string; description?: string }[]
  }[]
  portfolioBadge?: string
  portfolioTitle?: string
  portfolioDescription?: string
  portfolioProjects?: {
    title?: string
    category?: string
    description?: string
    technologies?: string[]
    liveUrl?: string
    githubUrl?: string
    imageUrl?: string
    modalImageUrls?: string[]
  }[]
  testimonialsBadge?: string
  testimonialsTitle?: string
  testimonialsDescription?: string
  testimonials?: { quote?: string; author?: string; company?: string; country?: string }[]
  ctaTitle?: string
  ctaDescription?: string
  ctaButtonLabel?: string
  ctaButtonLink?: string
  ctaFacebookLabel?: string
  ctaFacebookLink?: string
  ctaNote?: string
  footerBrand?: string
  footerTagline?: string
  footerLinks?: LinkItem[]
  socialLinks?: LinkItem[]
}

export async function getSanitySiteContent(): Promise<SiteContent | null> {
  const query = `*[_type == "siteContent"][0]{
    _id, _type, seoTitle, seoDescription, brandName, navLinks,
    headerCtaLabel, headerCtaLink, mobileContactLabel, mobileCtaLabel,
    heroBadge, heroTitle, heroSubtitle, heroSubtitleMobile, heroButtons, heroStats,
    servicesBadge, servicesTitle, servicesDescription, services,
    marketingBadge, marketingTitle, marketingDescription,
    marketingFooterPrefix, marketingFooterStrong, marketingFooterSuffix,
    featuresBadge, featuresTitle, featuresDescription, featureTabs,
    portfolioBadge, portfolioTitle, portfolioDescription,
    portfolioProjects[]{
      title, category, description, technologies, liveUrl, githubUrl,
      "imageUrl": coalesce(image.asset->url, imageUrl),
      "modalImageUrls": coalesce(modalImages[].asset->url, modalImageUrls)
    },
    testimonialsBadge, testimonialsTitle, testimonialsDescription, testimonials,
    ctaTitle, ctaDescription, ctaButtonLabel, ctaButtonLink,
    ctaFacebookLabel, ctaFacebookLink, ctaNote,
    footerBrand, footerTagline, footerLinks, socialLinks
  }`
  return sanityQuery<SiteContent>(query)
}

// --- Blog -----------------------------------------------------------------
// Posts come from Sanity "Blog Post" documents, merged over the starter
// posts in website-data/blogData.ts (Sanity wins on the same slug), so /blog
// is never empty and daily Studio posts appear within about a minute.

export type PortableTextBlock = {
  _type: string
  style?: string
  listItem?: string
  level?: number
  children?: { _type: string; text?: string; marks?: string[] }[]
  markDefs?: { _key: string; _type: string; href?: string }[]
  asset?: { url?: string }
  url?: string
}

export type BlogPost = {
  _id?: string
  _type?: string
  title: string
  slug: string
  excerpt?: string
  coverImageUrl?: string
  body?: PortableTextBlock[]
  author?: string
  publishedAt?: string
  category?: string
  tags?: string[]
  seoTitle?: string
  seoDescription?: string
  postStyle?: string
  problem?: string
  whatWeDid?: string
  result?: string
  lesson?: string
}

const blogFields = `
  _id, _type, title,
  "slug": slug.current,
  excerpt,
  "coverImageUrl": coverImage.asset->url,
  body[]{..., "url": asset->url},
  author, publishedAt, category, tags, seoTitle, seoDescription, postStyle, problem, whatWeDid, result, lesson
`

export async function getSanityBlogPosts(): Promise<BlogPost[] | null> {
  const query = `*[_type == "blogPost" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) { ${blogFields} }`
  const posts = await sanityQuery<BlogPost[]>(query)
  if (!posts) return null
  const valid = posts.filter((p) => p && p.title && p.slug)
  return valid.length ? valid : null
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const { starterBlogPosts } = await import("@/website-data/blogData")
  const sanityPosts = await getSanityBlogPosts()
  const bySlug = new Map<string, BlogPost>()
  for (const post of starterBlogPosts) bySlug.set(post.slug, post)
  for (const post of sanityPosts ?? []) bySlug.set(post.slug, post)
  return [...bySlug.values()].sort((a, b) =>
    (b.publishedAt || "").localeCompare(a.publishedAt || "")
  )
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const posts = await getAllBlogPosts()
  return posts.find((p) => p.slug === slug) ?? null
}


// --- Case studies (/work) -------------------------------------------------
// Denovers-style structure in Devvore plain words. Sanity "Case Study"
// documents merge over honest starters in website-data/caseStudyData.ts.
export type CaseStudy = {
  _id?: string; _type?: string
  title: string; slug: string
  clientName?: string; businessType?: string; industry?: string
  location?: string; year?: string; excerpt?: string
  coverImageUrl?: string; services?: string[]
  problem?: string
  chapters?: { heading?: string; body?: string; imageUrl?: string; videoUrl?: string }[]
  isExample?: boolean
  outcome?: string
  outcomeTiles?: { value?: string; label?: string }[]
  testimonialQuote?: string; testimonialAuthor?: string
  liveUrl?: string; publishedAt?: string
  seoTitle?: string; seoDescription?: string
}
const caseFields = `
  _id, _type, title, "slug": slug.current, clientName, businessType,
  industry, location, year, excerpt,
  "coverImageUrl": coalesce(coverImage.asset->url, coverImageUrl),
  services, problem, chapters[]{heading, body, "imageUrl": coalesce(image.asset->url, imageUrl), videoUrl}, outcome, outcomeTiles, isExample,
  testimonialQuote, testimonialAuthor, liveUrl, publishedAt,
  seoTitle, seoDescription
`
export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  const { starterCaseStudies } = await import("@/website-data/caseStudyData")
  const sanityCases = await sanityQuery<CaseStudy[]>(
    `*[_type == "caseStudy" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) { ${caseFields} }`
  )
  const bySlug = new Map<string, CaseStudy>()
  for (const c of starterCaseStudies) bySlug.set(c.slug, c)
  for (const c of sanityCases ?? []) if (c?.title && c?.slug) bySlug.set(c.slug, c)
  return [...bySlug.values()].sort((a,b)=>(b.publishedAt||"").localeCompare(a.publishedAt||""))
}
export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const cases = await getAllCaseStudies()
  return cases.find((c) => c.slug === slug) ?? null
}
