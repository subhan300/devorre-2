// Enables Next.js draft mode for Sanity preview.
//
// Ways in:
// 1. Studio Presentation tool — calls this route with
//    `sanity-preview-secret` + `sanity-preview-pathname`. When
//    SANITY_API_READ_TOKEN (Viewer token) is set, the secret is validated
//    against the dataset via next-sanity and draft content is fetched.
//    Without the token we still enable draft mode and redirect, so
//    Presentation can connect (VisualEditing overlay in app/layout.tsx)
//    and preview published content; no draft data is exposed because
//    lib/sanity.ts only fetches drafts when the token exists.
// 2. Direct link with ?secret=<SANITY_PREVIEW_SECRET> (env var, never code).
// Anything else returns 401 and the site stays published-only.

import { draftMode } from "next/headers"
import { redirect } from "next/navigation"
import { createClient } from "next-sanity"
import { defineEnableDraftMode } from "next-sanity/draft-mode"
import { sanityDataset, sanityProjectId } from "@/lib/sanity"

function safePath(path: string | null): string {
  return path && path.startsWith("/") && !path.startsWith("//") ? path : "/"
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get("secret")
  const expected = process.env.SANITY_PREVIEW_SECRET

  if (secret && expected && secret === expected) {
    ;(await draftMode()).enable()
    redirect(safePath(searchParams.get("slug")))
  }

  if (searchParams.has("sanity-preview-secret")) {
    const token = process.env.SANITY_API_READ_TOKEN
    if (token) {
      const client = createClient({
        projectId: sanityProjectId,
        dataset: sanityDataset,
        apiVersion: "2024-01-01",
        useCdn: false,
        token,
      })
      const { GET: enableViaSanitySecret } = defineEnableDraftMode({ client })
      return enableViaSanitySecret(request)
    }
    ;(await draftMode()).enable()
    redirect(safePath(searchParams.get("sanity-preview-pathname")))
  }

  return new Response("Invalid preview secret", { status: 401 })
}
