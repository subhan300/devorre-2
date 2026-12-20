// Seed Sanity with the current live devvore.com content (exact copy, no changes).
//
// One-time token steps (Subhan, ~2 min):
// 1. https://www.sanity.io/manage -> project e2xw6p0f -> API -> Tokens
//    -> Add API token -> name "seed" -> permissions: Editor -> Save, copy token.
// 2. Run:  SANITY_WRITE_TOKEN=<token> node scripts/seed-sanity.mjs
//    Optional: add --upload-videos to also copy the 2 marketing videos/posters
//    into Sanity assets (default keeps the working Vercel Blob URLs).
// 3. Delete the token in Sanity after seeding.
// The site keeps its built-in fallback, so seeding cannot blank the site.
import { readFileSync } from "node:fs"

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e2xw6p0f"
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
const token = process.env.SANITY_WRITE_TOKEN
if (!token) {
  console.error("Missing SANITY_WRITE_TOKEN. See steps at top of this file.")
  process.exit(1)
}
const uploadVideos = process.argv.includes("--upload-videos")
const { siteContent, marketingItems } = JSON.parse(
  readFileSync(new URL("./seed-content.json", import.meta.url), "utf8")
)
const api = `https://${projectId}.api.sanity.io/v2024-01-01`
const headers = { Authorization: `Bearer ${token}` }

async function uploadAsset(kind, url, filename) {
  const file = await fetch(url)
  if (!file.ok) throw new Error(`download ${url}: ${file.status}`)
  const body = Buffer.from(await file.arrayBuffer())
  const res = await fetch(
    `${api}/assets/${kind}/${dataset}?filename=${encodeURIComponent(filename)}`,
    { method: "POST", headers, body }
  )
  if (!res.ok) throw new Error(`upload ${filename}: ${res.status} ${await res.text()}`)
  return (await res.json()).document._id
}

if (uploadVideos) {
  for (const item of marketingItems) {
    try {
      if (item.videoUrl) {
        const id = await uploadAsset("files", item.videoUrl, `${item._id}.mp4`)
        item.videoFile = { _type: "file", asset: { _type: "reference", _ref: id } }
        console.log("uploaded video", item._id)
      }
      if (item.posterUrl) {
        const id = await uploadAsset("images", item.posterUrl, `${item._id}.jpg`)
        item.posterImage = { _type: "image", asset: { _type: "reference", _ref: id } }
        console.log("uploaded poster", item._id)
      }
    } catch (e) {
      console.warn("asset upload failed, keeping URL fields:", item._id, e.message)
    }
  }
}

const mutations = [siteContent, ...marketingItems].map((doc) => ({
  createOrReplace: doc,
}))
const res = await fetch(`${api}/data/mutate/${dataset}`, {
  method: "POST",
  headers: { ...headers, "Content-Type": "application/json" },
  body: JSON.stringify({ mutations }),
})
if (!res.ok) {
  console.error("Seed failed:", res.status, await res.text())
  process.exit(1)
}
console.log("Seeded: 1 siteContent +", marketingItems.length, "marketingItems")
const q = encodeURIComponent(
  `{"site":count(*[_type=="siteContent"]),"marketing":count(*[_type=="marketingItem"])}`
)
const check = await fetch(`${api}/data/query/${dataset}?query=${q}`)
console.log("Counts now:", JSON.stringify((await check.json()).result))
