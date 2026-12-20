# Devvore CMS (Sanity) — how to edit devvore.com yourself

Sanity project `e2xw6p0f`, dataset `production`. The editing screen
(Sanity Studio) is built into the website: **https://devvore.com/studio**
(sign in with the same Google account used at sanity.io/manage).

## What is editable in Sanity

- **Site Content** (one document, grouped tabs): SEO title/description,
  header/nav + buttons, hero title/subtitle/buttons/stats, services heading
  + cards, marketing heading + text under videos, features tabs, portfolio
  heading + projects, testimonials, bottom CTA, footer text/links/socials.
- **Marketing Item** (one document each): videos and tip cards in
  "Latest from Devvore" — upload MP4 or paste a video URL, title, caption,
  Order (1 = first), Publish. Live on the site within about a minute.

Every field falls back to the built-in website content when empty, and the
whole site falls back if Sanity is unreachable — editing cannot blank the site.

## One-time seed (fills Studio with the current live content)

1. sanity.io/manage → project `e2xw6p0f` → API → Tokens → Add API token,
   name `seed`, permissions **Editor**, copy the token.
2. `SANITY_WRITE_TOKEN=<token> node scripts/seed-sanity.mjs`
   (add `--upload-videos` to also copy the 2 marketing videos/posters into
   Sanity assets; by default their working Vercel Blob URLs are kept).
3. Delete the token in Sanity after seeding.

Portfolio cover/popup images stay built-in until an image is uploaded on the
project in Studio (empty image = built-in image).

## Notes

- CORS: sanity.io/manage → project → API → CORS origins must include
  `https://devvore.com` (allow credentials) for Studio login.
- Vercel env (devorre-2): `NEXT_PUBLIC_SANITY_PROJECT_ID=e2xw6p0f`,
  `NEXT_PUBLIC_SANITY_DATASET=production`.

## Preview before publishing

Studio has a **Presentation** tab (top of devvore.com/studio): the website
shows on the right while you edit on the left. Edit text/video, click the
preview refresh icon, check how it looks, then **Publish** — visitors only
ever see published content. Preview needs two Vercel env vars on devorre-2:
`SANITY_PREVIEW_SECRET` (random string) and `SANITY_API_READ_TOKEN`
(sanity.io/manage → project → API → Tokens → Add API token, name
`preview-read`, permissions **Viewer**). `/api/draft/disable` exits preview.

## Blog (daily posts)

- Live at **https://devvore.com/blog** (Blog link in the top menu).
- Add a post: Studio → **Blog Post → Create** → title, click **Generate**
  for slug, excerpt, cover image, body, category/tags → **Publish**.
  Live on /blog within about a minute; preview first in the Presentation tab.
- 3 starter posts are built into the site and show until Sanity posts with
  the same slug replace them. To copy them into Studio for editing:
  `SANITY_WRITE_TOKEN=<editor token> node scripts/seed-blog.mjs`, then
  delete the token.
- Sitemap: https://devvore.com/sitemap.xml (includes blog posts).
