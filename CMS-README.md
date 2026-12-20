# Devvore CMS (Sanity) — how to edit devvore.com yourself

Sanity project `e2xw6p0f`, dataset `production`. The editing screen
(Sanity Studio) is built into the website.

## Open the editor

1. Go to **https://devvore.com/studio**
2. Sign in with the **same Google account** you used at sanity.io/manage.
   No separate password.

## Daily use

- **Add a video:** Marketing Item → Create → upload MP4, add title +
  caption, Order = 1 (shown first) → **Publish**. It appears on
  devvore.com within about a minute. No code, no deploy.
- **Change text:** Site Content → Create (one document only) → edit
  hero/services/CTA text → **Publish**. Empty fields keep the built-in
  website text.
- **Remove/reorder:** delete the item, or change its Order number,
  then Publish.

## Notes

- Videos uploaded in Sanity are hosted by Sanity (free tier is fine to start).
- If Sanity has no marketing items, the site falls back to
  `website-data/marketingData.ts`, so the section never goes empty.
- CORS: in sanity.io/manage → project → API → CORS origins, make sure
  `https://devvore.com` is added (allow credentials). Without it the
  Studio login/data calls are blocked by the browser.
- Env vars on Vercel (devorre-2): `NEXT_PUBLIC_SANITY_PROJECT_ID=e2xw6p0f`,
  `NEXT_PUBLIC_SANITY_DATASET=production`.
