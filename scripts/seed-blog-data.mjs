// Starter blog posts for scripts/seed-blog.mjs (mirror of website-data/blogData.ts).
// Starter blog posts shown on /blog until matching posts are published in
// Sanity Studio (Blog Post documents win over these by slug). Plain,
// practical tips for Niagara local businesses — no prices, no fake claims.

function block(text, style = "normal") {
  return {
    _type: "block",
    style,
    children: [{ _type: "span", text, marks: [] }],
    markDefs: [],
  }
}

function bullet(text) {
  return {
    _type: "block",
    style: "normal",
    listItem: "bullet",
    level: 1,
    children: [{ _type: "span", text, marks: [] }],
    markDefs: [],
  }
}

export const starterBlogPosts = [
  {
    title: "Why Niagara customers can't find your business online",
    slug: "why-niagara-customers-cant-find-your-business-online",
    excerpt:
      "Good work is not enough if people nearby can't find you. Three simple fixes that help local customers discover your business.",
    author: "Devvore",
    publishedAt: "2026-12-20T12:00:00.000Z",
    category: "Marketing Tips",
    tags: ["local business", "google", "niagara"],
    body: [
      block(
        "Many Niagara businesses do great work but stay invisible online. When someone nearby needs a roofer, a plumber, or a salon, they search on their phone first. If your business does not show up clearly, they call the next name on the list."
      ),
      block("1. Keep your business information consistent", "h2"),
      block(
        "Your business name, phone number, and service area should read the same way everywhere: your website, Facebook page, Instagram profile, and Google listing. Mixed information confuses customers and search engines."
      ),
      block("2. Say exactly what you do and where", "h2"),
      block(
        "A visitor should understand your service and your area in a few seconds. \"Roof repair in St. Catharines and Niagara Falls\" is clearer than a general slogan."
      ),
      block("3. Make the next step obvious", "h2"),
      bullet("A clear call or message button on every page"),
      bullet("Your service area written in plain words"),
      bullet("Recent photos of your real work"),
      block(
        "None of this needs a big budget. It needs clear information, kept up to date, in the places your customers already look."
      ),
    ],
  },
  {
    title: "Missed calls are missed jobs: a simple fix for busy owners",
    slug: "missed-calls-are-missed-jobs",
    excerpt:
      "When you are on a job, you can't answer every call. Here is how local businesses stop losing customers to voicemail.",
    author: "Devvore",
    publishedAt: "2026-12-19T12:00:00.000Z",
    category: "Booking Tips",
    tags: ["missed calls", "booking", "local business"],
    body: [
      block(
        "If you run a small team, you are often the person doing the work and the person answering the phone. Calls that come in during a job go to voicemail — and many callers simply try the next business instead of leaving a message."
      ),
      block("What helps", "h2"),
      bullet("An automatic reply that answers basic questions right away"),
      bullet("Online booking so customers can pick a time without calling"),
      bullet("Reminders that reduce no-shows"),
      block(
        "An AI booking assistant can handle the first conversation — services, area, and booking a time — while you finish the job in front of you. You still approve the work; you just stop losing the enquiry."
      ),
      block(
        "Start by checking how many calls you missed this week. For most owner-run businesses, that number is bigger than they expect."
      ),
    ],
  },
  {
    title: "Facebook and Instagram for local businesses: post what builds trust",
    slug: "facebook-instagram-local-business-trust",
    excerpt:
      "You don't need daily viral posts. Local customers follow businesses that look real, active, and easy to contact.",
    author: "Devvore",
    publishedAt: "2026-12-18T12:00:00.000Z",
    category: "Social Media",
    tags: ["facebook", "instagram", "content"],
    body: [
      block(
        "Local customers rarely choose a business from one perfect post. They look at your page to answer a simple question: is this business real, active, and easy to reach?"
      ),
      block("Posts that build trust", "h2"),
      bullet("Before-and-after photos of real jobs"),
      bullet("Short videos explaining one common customer question"),
      bullet("Your service area and how to book, pinned at the top"),
      bullet("Real reviews, shared with the customer's permission"),
      block("Keep it simple and consistent", "h2"),
      block(
        "A few honest posts every week beat a burst of posts followed by silence. Show the work, say where you work, and make messaging you easy. That is what turns nearby scrollers into enquiries."
      ),
    ],
  },
]
