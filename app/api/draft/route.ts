// Enables Next.js draft mode for Sanity preview.
// Two ways in:
// 1. Studio Presentation tool — it calls this route with a one-time
//    `sanity-preview-secret`; validated by next-sanity against the dataset
//    (needs SANITY_API_READ_TOKEN, a Viewer token).
// 2. Direct link with ?secret=<SANITY_PREVIEW_SECRET> (env var, never in code).
// Without a valid secret this returns 401 and the site stays published-only.

import { draftMode } from "next/headers"
import { redirect } from "next/navigation"
import { createClient } from "next-sanity"
import { defineEnableDraftMode } from "next-sanity/draft-mode"
import { sanityDataset, sanityProjectId } from "@/lib/sanity"

const client = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN,
})

const { GET: enableViaSanitySecret } = defineEnableDraftMode({ client })

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get("secret")
  const expected = process.env.SANITY_PREVIEW_SECRET

  if (secret && expected && secret === expected) {
    ;(await draftMode()).enable()
    const slug = searchParams.get("slug") || "/"
    // Only allow same-site relative paths.
    redirect(slug.startsWith("/") && !slug.startsWith("//") ? slug : "/")
  }

  if (searchParams.has("sanity-preview-secret")) {
    return enableViaSanitySecret(request)
  }

  return new Response("Invalid preview secret", { status: 401 })
}
