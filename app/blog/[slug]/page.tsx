import { sanityAttr } from "@/lib/sanity-attr"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import PortableText from "@/components/PortableText"
import {
  getAllBlogPosts,
  getBlogPost,
  getSanitySiteContent,
} from "@/lib/sanity"

export const revalidate = 60

export async function generateStaticParams() {
  const posts = await getAllBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return { title: "Blog — Devvore" }
  return {
    title: post.seoTitle || `${post.title} — Devvore Blog`,
    description: post.seoDescription || post.excerpt || undefined,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt || undefined,
      type: "article",
      images: post.coverImageUrl ? [post.coverImageUrl] : undefined,
    },
  }
}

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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [content, post] = await Promise.all([
    getSanitySiteContent(),
    getBlogPost(slug),
  ])
  if (!post) notFound()
  return (
    <div className="flex flex-col min-h-screen max-w-[1700px] mx-auto">
      <Header content={content} />
      <main className="flex-1 pt-36 md:pt-44 pb-20">
        <article className="container mx-auto max-w-3xl px-4">
          <Link
            href="/blog"
            className="font-medium text-purple-700 dark:text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300"
          >
            ← All blog posts
          </Link>
          <h1 data-sanity={sanityAttr(post._id,"blogPost","title")} className="mt-6 text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            {post.title}
          </h1>
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            {formatDate(post.publishedAt)}
            {post.author ? ` · ${post.author}` : ""}
            {post.category ? ` · ${post.category}` : ""}
          </p>
          {post.coverImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImageUrl}
              alt=""
              className="mt-8 w-full rounded-2xl object-cover"
            />
          ) : null}
          {post.postStyle === "caseStudy" && (post.problem || post.whatWeDid || post.result || post.lesson) ? (
            <div className="mt-8 space-y-10">
              {([["01","The problem",post.problem],["02","What we did",post.whatWeDid],["03","The result",post.result],["04","The lesson",post.lesson]] as const).map(([num,title,body]) => body ? (
                <section key={num}>
                  <p className="text-sm font-bold tracking-widest text-purple-700 dark:text-purple-400">{num}</p>
                  <h2 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
                  <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-gray-700 dark:text-gray-300">{body}</p>
                </section>
              ) : null)}
            </div>
          ) : null}
          <div className="mt-8 text-lg">
            <PortableText blocks={post.body} />
          </div>
          {post.tags?.length ? (
            <p className="mt-10 text-sm text-gray-500 dark:text-gray-400">
              Tags: {post.tags.join(", ")}
            </p>
          ) : null}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
            <h2 className="text-2xl font-bold">
              Want this for your business?
            </h2>
            <p className="mt-2">
              DM &quot;START&quot; on Facebook or Instagram, or book a free
              call and tell us what kind of business you run.
            </p>
          </div>
        </article>
      </main>
      <Footer content={content} />
    </div>
  )
}
