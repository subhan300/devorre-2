import { sanityAttr } from "@/lib/sanity-attr"
import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { getAllBlogPosts, getSanitySiteContent } from "@/lib/sanity"

export const metadata: Metadata = {
  title: "Blog — Devvore | Marketing Tips for Niagara Local Businesses",
  description:
    "Practical marketing, booking and social media tips for Niagara-area local businesses from Devvore.",
}

export const revalidate = 60

function formatDate(iso?: string) {
  if (!iso) return ""
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default async function BlogPage() {
  const [content, posts] = await Promise.all([
    getSanitySiteContent(),
    getAllBlogPosts(),
  ])
  return (
    <div className="flex flex-col min-h-screen max-w-[1700px] mx-auto">
      <Header content={content} />
      <main className="flex-1 pt-36 md:pt-44 pb-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.02em] text-gray-900 dark:text-white">
            Blog
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Practical tips on getting more calls, messages and bookings for
            your Niagara local business.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-xl"
              >
                {post.coverImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.coverImageUrl}
                    alt=""
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 px-6 text-center text-lg font-semibold text-white">
                    {post.category || "Devvore Blog"}
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(post.publishedAt)}
                    {post.category ? ` · ${post.category}` : ""}
                  </p>
                  <h2 data-sanity={sanityAttr(post._id,"blogPost","title")} className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-purple-700"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  {post.excerpt ? (
                    <p className="mt-3 flex-1 text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                  ) : null}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 font-medium text-purple-600 hover:text-purple-800"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer content={content} />
    </div>
  )
}
