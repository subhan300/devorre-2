// Seed the 2 honest starter case studies into Sanity Studio so they are
// editable documents. Needs an Editor token (never paste it in chat):
//   SANITY_WRITE_TOKEN=<token> node scripts/seed-case-studies.mjs
import { starterCaseStudies } from "./seed-case-studies-data.mjs"
const token = process.env.SANITY_WRITE_TOKEN
if (!token) { console.error("Set SANITY_WRITE_TOKEN (Editor) first."); process.exit(1) }
const mutations = starterCaseStudies.map((c) => ({ createOrReplace: {
  _id: `caseStudy-${c.slug}`, _type: "caseStudy", title: c.title,
  slug: { _type: "slug", current: c.slug }, clientName: c.clientName,
  businessType: c.businessType, industry: c.industry, location: c.location,
  year: c.year, excerpt: c.excerpt, services: c.services, problem: c.problem,
  chapters: c.chapters.map((ch,i)=>({_key:`ch${i}`,_type:"chapter",heading:ch.heading,body:ch.body,videoUrl:ch.videoUrl,imageUrl:ch.imageUrl?(ch.imageUrl.startsWith('http')?ch.imageUrl:'https://devvore.com'+ch.imageUrl):undefined})),
  outcome: c.outcome,
  outcomeTiles: c.outcomeTiles.map((t,i)=>({_key:`tile${i}`,_type:"tile",...t})),
  liveUrl: c.liveUrl, publishedAt: c.publishedAt, isExample: !!c.isExample, coverImageUrl: c.coverImageUrl ? (c.coverImageUrl.startsWith('http') ? c.coverImageUrl : 'https://devvore.com'+c.coverImageUrl) : undefined,
}}))
const res = await fetch("https://e2xw6p0f.api.sanity.io/v2021-10-21/data/mutate/production", {
  method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
  body: JSON.stringify({ mutations }),
})
console.log(res.status, await res.text())
