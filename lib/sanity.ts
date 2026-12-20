// Sanity CMS integration (no extra packages needed — uses Sanity's HTTP API).
// Every section reads Sanity first and falls back to the built-in content in
// website-data/ when Sanity is empty or unreachable, so the site never breaks.

export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f"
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

export async function getSanityMarketingPosts(): Promise<MarketingPost[] | null> {
  const query = `*[_type == "marketingItem"] | order(order asc, _createdAt desc) {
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
    seoTitle, seoDescription, brandName, navLinks,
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
