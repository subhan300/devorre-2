import type { CaseStudy } from "@/lib/sanity"

// Honest starter case studies from real Devvore work only.
// No invented metrics, clients, or results. Sanity documents with the
// same slug replace these; new Studio case studies merge in.
export const starterCaseStudies: CaseStudy[] = [
  {
    title: "Hair salon: never miss a booking again — AI answers, marketing fills the chairs",
    slug: "hair-salon-ai-booking-marketing-example",
    clientName: "Example scenario — a Niagara hair salon",
    businessType: "Hair salon",
    industry: "Beauty & personal care",
    location: "Niagara, Ontario",
    year: "2026",
    isExample: true,
    coverImageUrl: "https://fpomg14qc0re1wtw.public.blob.vercel-storage.com/work/hair-salon-cover.webp",
    excerpt:
      "Example story: how we would connect an AI booking assistant, reminders and Facebook/Instagram marketing for a busy hair salon — so missed calls stop meaning empty chairs.",
    services: ["AI booking assistant (calls, DMs & website)", "Appointment reminders", "Facebook & Instagram content", "Google profile setup", "Simple website with online booking"],
    problem:
      "A stylist cannot answer the phone with foils in her hands. Calls go to voicemail, Instagram DMs sit unread until closing, and the customer books the salon down the street instead. Slow days stay slow because nobody is posting the work or reminding clients it is time to come back. The salon is good at hair — it is losing bookings to silence, not to better haircuts.",
    chapters: [
      {
        heading: "AI answers every call and message, 24/7",
        body: "We connect an AI booking assistant to the salon's phone, website and social DMs. It answers common questions (services, hours, location), offers open times, and books the appointment — even at 9 PM when the salon is closed. The owner sees every booking and can step in any time.",
        imageUrl: "https://fpomg14qc0re1wtw.public.blob.vercel-storage.com/work/hair-salon-booking.webp",
      },
      {
        heading: "Reminders that stop no-shows and bring clients back",
        body: "Automatic reminders go out before each appointment, so chairs do not sit empty from forgotten bookings. After a visit, a friendly follow-up invites a review and, a few weeks later, a reminder that it is time for the next cut or colour — turning one visit into a regular client.",
      },
      {
        heading: "Marketing that shows the work, every week",
        body: "Short before/after videos and photos of real work on Facebook and Instagram, a Google profile that shows up when people search 'hair salon near me', and simple local ads when the salon wants to fill slow days. People nearby see the work, trust it, and tap to book.",
        videoUrl: "https://fpomg14qc0re1wtw.public.blob.vercel-storage.com/marketing/devvore-marketing.mp4",
      },
    ],
    outcome:
      "This is an example scenario, not a real client result. The value is simple: fewer missed calls, fewer empty chairs, and marketing that runs every week without the owner filming and posting after a full day on her feet. Want this setup for your salon? DM \"START\" and tell us about your business.",
    outcomeTiles: [
      { value: "24/7", label: "AI answers calls & DMs" },
      { value: "Reminders", label: "Fewer no-shows, more rebooks" },
      { value: "Weekly", label: "Content that fills slow days" },
    ],
    publishedAt: "2026-12-20T12:00:00.000Z",
  },
  {
    title: "A website the owner can update himself — text, videos and blogs, no developer needed",
    slug: "devvore-website-cms-marketing-system",
    clientName: "Devvore (our own website)",
    businessType: "Marketing agency — our own project",
    industry: "Local business marketing",
    location: "Niagara Falls, Ontario",
    year: "2026",
    excerpt:
      "We rebuilt devvore.com so every word, video and blog post is edited from one simple studio — the same system we set up for local businesses.",
    services: ["Website", "Sanity CMS (edit text & upload video)", "Live preview before publishing", "Blog page", "Facebook & Instagram marketing videos"],
    problem:
      "Our own website was static. Changing one line of text or adding a new marketing video meant editing code and redeploying. That is exactly the problem many local businesses have: the website exists, but nobody can update it, so it slowly goes out of date and stops bringing calls.",
    chapters: [
      {
        heading: "Everything moved into one editing studio",
        body: "We connected the website to Sanity, a simple content studio. Hero text, services, marketing videos, footer links and blog posts now live in one place. Edit, preview, publish — the change is live in about a minute, from a phone or laptop.",
      },
      {
        heading: "Live preview before anything goes public",
        body: "With the Presentation preview, you click the words on the page itself, type the change, and see it on the website beside the editor before publishing. No guessing, no broken pages — and if anything is ever empty, the site safely falls back to its built-in content.",
      },
      {
        heading: "Marketing videos and a daily blog, built in",
        body: "New short videos (like our pharmacy story) are uploaded straight into the marketing section, and the blog page is ready for a new post every day — the same content we post on Facebook and Instagram, working for the business on its own website too.",
      },
    ],
    outcome:
      "devvore.com is live with a full editing studio at devvore.com/studio, a blog at devvore.com/blog, and marketing videos on the homepage. We tested it the honest way: changed the headline, published, and watched it appear live. This is the exact setup we offer Niagara local businesses.",
    outcomeTiles: [
      { value: "1 studio", label: "Edit text, video & blog in one place" },
      { value: "~1 min", label: "Publish to live website" },
      { value: "Live preview", label: "See changes before publishing" },
    ],
    liveUrl: "https://devvore.com",
    publishedAt: "2026-12-20T00:00:00.000Z",
  },
  {
    title: "Garage door company website live on its own domain — customers can finally find and call them",
    slug: "your-door-techs-website-live-on-domain",
    clientName: "Your Door Techs & More",
    businessType: "Garage door company",
    industry: "Home services",
    location: "United States (served online)",
    year: "2026",
    excerpt:
      "A clear service website for a garage door company, connected to their own domain with www working too — checked live, not just promised.",
    services: ["Website", "Domain connection (apex + www)", "Call buttons to the owner", "Live checks after launch"],
    problem:
      "The business needed a website customers could actually reach: clear services, an easy way to call, and their own domain name working properly — both the main address and the www version. A site that only works on a temporary link does not build trust and does not get found.",
    chapters: [
      {
        heading: "A simple site that says what they do and how to call",
        body: "The pages focus on the services a homeowner needs in a hurry and make calling the owner one tap. No clutter, no confusing menus — the same plain-words approach we use for Niagara home-service businesses.",
      },
      {
        heading: "Their own domain, connected and verified",
        body: "We connected yourdoortechsandmore.com and the www version to the live site, set the DNS records, and verified both addresses load correctly. Then we confirmed it with the family contact who asked for the change.",
      },
    ],
    outcome:
      "The website is live at yourdoortechsandmore.com and www.yourdoortechsandmore.com, both checked working after launch. Change requests go straight to production under an agreed process, so updates do not sit waiting.",
    outcomeTiles: [
      { value: "Live", label: "yourdoortechsandmore.com" },
      { value: "www ✓", label: "Both addresses verified working" },
      { value: "1 tap", label: "Call buttons reach the owner" },
    ],
    liveUrl: "https://yourdoortechsandmore.com",
    publishedAt: "2026-12-17T00:00:00.000Z",
  },
]
