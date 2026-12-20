# Devvore CMS (Sanity) — how to edit devvore.com yourself

The website is wired for Sanity. Until you finish the one signup step below,
the site shows the built-in content in `website-data/` (nothing breaks).

## One-time setup (only you can do this — about 5 minutes)

1. Go to https://www.sanity.io/manage and sign in with Google or GitHub (free).
2. Click **Create project** → name it `Devvore` → dataset `production` (public).
3. Copy the **Project ID** shown on the project page.
4. Go to Vercel → project **devorre-2** → **Settings → Environment Variables** and add:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your project id
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
5. In Sanity, add CORS origin: project → **API → CORS origins** → add `https://devvore.com`.
6. Redeploy in Vercel (Deployments → ⋯ → Redeploy), or tell Muse "Sanity is set up".
7. To get the editing screen (Sanity Studio) with the Devvore fields
   (`sanity/schemas/` in this repo), run once on your computer:
   `npm create sanity@latest` and choose your existing project, then copy the
   schema files from `sanity/schemas/` into the studio's `schemaTypes` folder.
   Or ask Muse to finish this step after you share the Project ID.

## Daily use (after setup)

- **Add a video:** Sanity Studio → **Marketing Item** → Create → upload MP4,
  title, caption, Order = 1 (shown first) → **Publish**. It appears on
  devvore.com within about a minute. No code, no deploy.
- **Change text:** Sanity Studio → **Site Content** → edit hero/services/CTA
  text → **Publish**.
- **Remove/reorder:** delete the item, or change its Order number, then Publish.

## Notes

- Videos uploaded in Sanity are hosted by Sanity (free tier is fine to start).
- If Sanity has no marketing items, the site falls back to
  `website-data/marketingData.ts`, so the section never goes empty.
