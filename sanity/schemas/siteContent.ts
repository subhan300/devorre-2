// Sanity schema: ALL editable site content in one "Site Content" document.
// Seeded with the current live content (scripts/seed-sanity.mjs).
// Any empty field keeps the built-in website text — the site never breaks.
const link = (name: string, title: string) => ({
  name,
  title,
  type: "object",
  fields: [
    { name: "label", title: "Label", type: "string" },
    { name: "href", title: "Link (URL or #section)", type: "string" },
  ],
})
const str = (name: string, title: string, group: string) => ({
  name, title, type: "string", group,
})
const txt = (name: string, title: string, group: string, rows = 2) => ({
  name, title, type: "text", rows, group,
})

export default {
  name: "siteContent",
  title: "Site Content (all website text)",
  type: "document",
  groups: [
    { name: "seo", title: "SEO" },
    { name: "header", title: "Header / Nav" },
    { name: "hero", title: "Hero" },
    { name: "services", title: "Services" },
    { name: "marketing", title: "Marketing section" },
    { name: "features", title: "Features" },
    { name: "portfolio", title: "Portfolio" },
    { name: "testimonials", title: "Testimonials" },
    { name: "cta", title: "Bottom CTA" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    str("seoTitle", "Browser / SEO title", "seo"),
    txt("seoDescription", "SEO description", "seo", 3),

    str("brandName", "Brand name (logo text)", "header"),
    {
      name: "navLinks", title: "Nav links", type: "array", group: "header",
      of: [link("navLink", "Nav link")],
    },
    str("headerCtaLabel", "Header button label", "header"),
    str("headerCtaLink", "Header button link", "header"),
    str("mobileContactLabel", "Mobile menu contact label", "header"),
    str("mobileCtaLabel", "Mobile menu button label", "header"),

    str("heroBadge", "Hero badge (not shown yet)", "hero"),
    txt("heroTitle", "Hero title (one line per line break)", "hero", 3),
    txt("heroSubtitle", "Hero subtitle", "hero"),
    txt("heroSubtitleMobile", "Hero subtitle (mobile)", "hero"),
    {
      name: "heroButtons", title: "Hero buttons", type: "array", group: "hero",
      of: [{
        name: "heroButton", title: "Button", type: "object",
        fields: [
          { name: "label", title: "Label", type: "string" },
          { name: "link", title: "Link", type: "string" },
          {
            name: "variant", title: "Style", type: "string",
            options: { list: [
              { title: "Primary (gradient)", value: "primary" },
              { title: "Outline", value: "outline" },
            ], layout: "radio" },
          },
          {
            name: "icon", title: "Arrow icon", type: "string",
            options: { list: [
              { title: "Arrow right", value: "arrow-right" },
              { title: "Long arrow", value: "arrow-long" },
            ], layout: "radio" },
          },
        ],
      }],
    },
    {
      name: "heroStats", title: "Hero stats", type: "array", group: "hero",
      of: [{
        name: "heroStat", title: "Stat", type: "object",
        fields: [
          { name: "number", title: "Number / big text", type: "string" },
          { name: "label", title: "Label", type: "string" },
          {
            name: "color", title: "Color", type: "string",
            options: { list: ["purple", "pink", "violet"], layout: "radio" },
          },
        ],
      }],
    },

    str("servicesBadge", "Services badge", "services"),
    str("servicesTitle", "Services heading", "services"),
    txt("servicesDescription", "Services description", "services"),
    {
      name: "services", title: "Service cards", type: "array", group: "services",
      of: [{
        name: "service", title: "Service", type: "object",
        fields: [
          { name: "title", title: "Title", type: "string" },
          { name: "description", title: "Description", type: "text", rows: 3 },
          { name: "buttonLabel", title: "Link label", type: "string" },
          { name: "link", title: "Link", type: "string" },
        ],
        preview: { select: { title: "title" } },
      }],
    },

    str("marketingBadge", "Marketing badge", "marketing"),
    str("marketingTitle", "Marketing heading", "marketing"),
    txt("marketingDescription", "Marketing description", "marketing", 3),
    str("marketingFooterPrefix", "Text under videos (before bold word)", "marketing"),
    str("marketingFooterStrong", "Bold word (e.g. \"START\")", "marketing"),
    str("marketingFooterSuffix", "Text under videos (after bold word)", "marketing"),

    str("featuresBadge", "Features badge", "features"),
    str("featuresTitle", "Features heading", "features"),
    txt("featuresDescription", "Features description", "features"),
    {
      name: "featureTabs", title: "Feature tabs", type: "array", group: "features",
      of: [{
        name: "featureTab", title: "Tab", type: "object",
        fields: [
          { name: "value", title: "Tab id (ai / websites / saas)", type: "string" },
          { name: "label", title: "Tab label", type: "string" },
          {
            name: "items", title: "Feature items", type: "array",
            of: [{
              name: "featureItem", title: "Feature", type: "object",
              fields: [
                { name: "title", title: "Title", type: "string" },
                { name: "description", title: "Description", type: "text", rows: 2 },
              ],
              preview: { select: { title: "title" } },
            }],
          },
        ],
        preview: { select: { title: "label" } },
      }],
    },

    str("portfolioBadge", "Portfolio badge", "portfolio"),
    str("portfolioTitle", "Portfolio heading", "portfolio"),
    txt("portfolioDescription", "Portfolio description", "portfolio", 3),
    {
      name: "portfolioProjects", title: "Portfolio projects", type: "array", group: "portfolio",
      of: [{
        name: "portfolioProject", title: "Project", type: "object",
        fields: [
          { name: "title", title: "Title", type: "string" },
          { name: "category", title: "Category", type: "string" },
          { name: "description", title: "Description", type: "text", rows: 3 },
          { name: "technologies", title: "Technologies", type: "array", of: [{ type: "string" }] },
          { name: "liveUrl", title: "Live demo link", type: "string" },
          { name: "githubUrl", title: "Code link", type: "string" },
          { name: "image", title: "Cover image (upload; empty = built-in image)", type: "image", options: { hotspot: true } },
          { name: "imageUrl", title: "Cover image URL (alternative)", type: "string" },
          { name: "modalImages", title: "Popup images (upload)", type: "array", of: [{ type: "image", options: { hotspot: true } }] },
          { name: "modalImageUrls", title: "Popup image URLs (alternative)", type: "array", of: [{ type: "string" }] },
        ],
        preview: { select: { title: "title", subtitle: "category" } },
      }],
    },

    str("testimonialsBadge", "Testimonials badge", "testimonials"),
    str("testimonialsTitle", "Testimonials heading", "testimonials"),
    txt("testimonialsDescription", "Testimonials description", "testimonials", 3),
    {
      name: "testimonials", title: "Testimonials", type: "array", group: "testimonials",
      of: [{
        name: "testimonial", title: "Testimonial", type: "object",
        fields: [
          { name: "quote", title: "Quote", type: "text", rows: 3 },
          { name: "author", title: "Author", type: "string" },
          { name: "company", title: "Company", type: "string" },
          { name: "country", title: "Country", type: "string" },
        ],
        preview: { select: { title: "author", subtitle: "quote" } },
      }],
    },

    str("ctaTitle", "CTA heading", "cta"),
    txt("ctaDescription", "CTA description", "cta", 3),
    str("ctaButtonLabel", "CTA main button label", "cta"),
    str("ctaButtonLink", "CTA main button link", "cta"),
    str("ctaFacebookLabel", "CTA second button label", "cta"),
    str("ctaFacebookLink", "CTA second button link", "cta"),
    txt("ctaNote", "CTA small note", "cta"),

    str("footerBrand", "Footer brand name", "footer"),
    txt("footerTagline", "Footer tagline", "footer"),
    {
      name: "footerLinks", title: "Footer links", type: "array", group: "footer",
      of: [link("footerLink", "Footer link")],
    },
    {
      name: "socialLinks", title: "Social links (label: Facebook / Instagram)", type: "array", group: "footer",
      of: [link("socialLink", "Social link")],
    },
  ],
  preview: { prepare: () => ({ title: "Site Content — all website text" }) },
}
