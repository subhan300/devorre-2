import { marketingData } from "@/website-data/marketingData"
import { getSanityMarketingPosts } from "@/lib/sanity"
import { siteAttr, sanityAttr } from "@/lib/sanity-attr"
import PageHeaderTitle from "./PageHeaderTtitle"
import type { SiteContent } from "@/lib/sanity"

const Marketing = async ({ content }: { content?: SiteContent | null }) => {
  // If Sanity is set up and has marketing items, use those.
  // Otherwise fall back to the built-in posts in website-data/marketingData.ts.
  const sanityPosts = await getSanityMarketingPosts()
  const posts = sanityPosts ?? marketingData.posts
  return (
    <section id="marketing" className="w-full py-12 md:py-24 bg-[#F2F0E9] dark:bg-[#101014]">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <PageHeaderTitle titleAttr={siteAttr(content,"marketingTitle")} descriptionAttr={siteAttr(content,"marketingDescription")} badgeAttr={siteAttr(content,"marketingBadge")}
            badge={content?.marketingBadge || marketingData.badge}
            title={content?.marketingTitle || marketingData.title}
            description={content?.marketingDescription || marketingData.description}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
          {posts.map((post, i) => (
            <article
              key={i}
              className="rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-xl overflow-hidden flex flex-col"
            >
              {post.type === "video" && "videoUrl" in post && post.videoUrl ? (
                <video
                  className="w-full aspect-[9/16] max-h-[520px] object-cover bg-black"
                  src={post.videoUrl}
                  poster={"posterUrl" in post ? post.posterUrl : undefined}
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <div className="aspect-[9/16] max-h-[520px] w-full bg-gradient-to-br from-[#0a1230] to-purple-900 text-white flex flex-col justify-center p-8">
                  <p className="text-sm font-bold tracking-widest text-purple-300">DEVVORE</p>
                  <p className="mt-6 text-3xl font-bold leading-tight">{post.title}</p>
                  <p className="mt-4 text-purple-100">{post.description}</p>
                  <p className="mt-8 text-sm font-semibold text-purple-300">
                    devvore.com • DM &quot;START&quot;
                  </p>
                </div>
              )}
              <div className="p-6">
                <p className="text-xs text-gray-400">{post.date}</p>
                <h3 data-sanity={sanityAttr((post as any)._id,"marketingItem","title")} className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{post.title}</h3>
                <p data-sanity={sanityAttr((post as any)._id,"marketingItem","caption")} className="mt-2 text-sm text-gray-600 dark:text-gray-400">{post.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          {content?.marketingFooterPrefix || "Want this for your business? DM"}{" "}
          <strong>{content?.marketingFooterStrong || '\u0022START\u0022'}</strong>{" "}
          {content?.marketingFooterSuffix ||
            "on Facebook or Instagram, or book a call below."}
        </p>
      </div>
    </section>
  )
}

export default Marketing
