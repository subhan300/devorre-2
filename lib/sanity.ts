// Sanity CMS integration (no extra packages needed — uses Sanity's HTTP API).
//
// HOW TO TURN IT ON (one time):
// 1. Create a free project at https://www.sanity.io/manage (sign in with Google/GitHub)
// 2. Copy the Project ID
// 3. In Vercel -> devorre-2 -> Settings -> Environment Variables, add:
//      NEXT_PUBLIC_SANITY_PROJECT_ID = your project id
//      NEXT_PUBLIC_SANITY_DATASET    = production
// 4. Redeploy. Until then, the site uses the built-in content in website-data/.

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production"

export const isSanityConfigured = Boolean(sanityProjectId)

export type MarketingPost = {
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
    const url = `https://${sanityProjectId}.api.sanity.io/v2024-01-01/data/query/${sanityDataset}?query=${encodeURIComponent(query)}`
    const res = await fetch(url, { next: { revalidate: 60 } })
    if (!res.ok) return null
    const json = await res.json()
    return (json.result ?? null) as T | null
  } catch {
    return null
  }
}

// Marketing items from Sanity, newest / lowest "order" first.
// Returns null when Sanity is not configured or has no items,
// so the page falls back to website-data/marketingData.ts.
export async function getSanityMarketingPosts(): Promise<MarketingPost[] | null> {
  const query = `*[_type == "marketingItem"] | order(order asc, _createdAt desc) {
    "type": coalesce(type, "tip"),
    title,
    "description": coalesce(caption, ""),
    "videoUrl": videoFile.asset->url,
    "posterUrl": posterImage.asset->url,
    "date": coalesce(date, "")
  }`
  const posts = await sanityQuery<MarketingPost[]>(query)
  if (!posts || posts.length === 0) return null
  return posts.filter((p) => p.title)
}

// Editable site text (hero / services / CTA headings) from Sanity.
// Returns null when not configured, so built-in text is used.
export type SiteContent = {
  heroTitle?: string
  heroSubtitle?: string
  servicesTitle?: string
  servicesDescription?: string
  ctaTitle?: string
  ctaDescription?: string
}

export async function getSanitySiteContent(): Promise<SiteContent | null> {
  const query = `*[_type == "siteContent"][0]{
    heroTitle, heroSubtitle, servicesTitle, servicesDescription, ctaTitle, ctaDescription
  }`
  return sanityQuery<SiteContent>(query)
}
