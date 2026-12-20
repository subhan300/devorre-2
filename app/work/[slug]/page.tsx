import { sanityAttr } from "@/lib/sanity-attr"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { getAllCaseStudies, getCaseStudy, getSanitySiteContent } from "@/lib/sanity"

export const revalidate = 60
export async function generateStaticParams() {
  const cases = await getAllCaseStudies()
  return cases.map((c) => ({ slug: c.slug }))
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = await getCaseStudy(slug)
  if (!c) return { title: "Our Work — Devvore" }
  return {
    title: c.seoTitle || `${c.title} — Devvore Case Study`,
    description: c.seoDescription || c.excerpt || undefined,
    openGraph: { title: c.seoTitle || c.title, description: c.seoDescription || c.excerpt || undefined, type: "article", images: c.coverImageUrl ? [c.coverImageUrl] : undefined },
  }
}

function Chapter({ num, title, body }: { num: string; title: string; body?: string }) {
  if (!body) return null
  return (
    <section className="mt-12">
      <p className="text-sm font-bold tracking-widest text-purple-700 dark:text-purple-400">{num}</p>
      <h2 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
      <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-gray-700 dark:text-gray-300">{body}</p>
    </section>
  )
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [content, c] = await Promise.all([getSanitySiteContent(), getCaseStudy(slug)])
  if (!c) notFound()
  return (
    <div className="flex flex-col min-h-screen max-w-[1700px] mx-auto">
      <Header content={content} />
      <main className="flex-1 pt-36 md:pt-44 pb-20">
        <article className="container mx-auto max-w-4xl px-4">
          <Link href="/work" className="font-medium text-purple-700 dark:text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300">← All case studies</Link>
          <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">{[c.industry, c.location, c.year].filter(Boolean).join(" · ")}</p>
          <h1 data-sanity={sanityAttr(c._id, "caseStudy", "title")} className="mt-3 text-4xl md:text-6xl font-bold leading-[1.05] tracking-[-0.02em] text-gray-900 dark:text-white">{c.title}</h1>
          {c.isExample ? <p className="mt-5 inline-block rounded-full bg-purple-100 px-4 py-1 text-sm font-semibold text-purple-700">Example scenario — how we would do it</p> : null}
          {c.clientName ? <p className="mt-4 text-lg font-medium text-purple-700 dark:text-purple-400">{c.clientName}{c.businessType ? ` — ${c.businessType}` : ""}</p> : null}
          {c.coverImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.coverImageUrl} alt="" className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover shadow-2xl" />
          ) : null}
          {c.services?.length ? (
            <div className="mt-10 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-xl">
              <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">What we did</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {c.services.map((s) => <li key={s} className="text-gray-700 dark:text-gray-300">✓ {s}</li>)}
              </ul>
            </div>
          ) : null}
          {c.outcomeTiles?.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {c.outcomeTiles.map((t, i) => (
                <div key={i} className="rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 p-6 text-white">
                  <p className="text-2xl font-bold">{t.value}</p>
                  <p className="mt-1 text-sm text-white/90">{t.label}</p>
                </div>
              ))}
            </div>
          ) : null}
          <Chapter num="01" title="The problem" body={c.problem} />
          {c.chapters?.length ? (
            <section className="mt-12">
              <p className="text-sm font-bold tracking-widest text-purple-700 dark:text-purple-400">02</p>
              <h2 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">The story</h2>
              {c.chapters.map((ch, i) => (
                <div key={i} className="mt-14">
                  {ch.heading ? <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{ch.heading}</h3> : null}
                  {ch.body ? <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-gray-700 dark:text-gray-300">{ch.body}</p> : null}
                  {ch.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={ch.imageUrl} alt="" className="mt-6 aspect-[16/9] w-full rounded-3xl object-cover shadow-xl" />
                  ) : null}
                  {ch.videoUrl ? (
                    <video src={ch.videoUrl} controls playsInline preload="metadata" className="mt-6 aspect-video w-full rounded-3xl bg-black shadow-xl" />
                  ) : null}
                </div>
              ))}
            </section>
          ) : null}
          <Chapter num="03" title="The result" body={c.outcome} />
          {c.testimonialQuote ? (
            <blockquote className="mt-12 rounded-2xl border-l-4 border-purple-600 bg-purple-50 dark:bg-purple-500/10 p-8">
              <p className="text-xl italic text-gray-800 dark:text-gray-100">“{c.testimonialQuote}”</p>
              {c.testimonialAuthor ? <footer className="mt-3 font-medium text-gray-600 dark:text-gray-400">— {c.testimonialAuthor}</footer> : null}
            </blockquote>
          ) : null}
          {c.liveUrl ? <p className="mt-10"><a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-purple-700 dark:text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300">See it live: {c.liveUrl} →</a></p> : null}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
            <h2 className="text-2xl font-bold">Want a story like this for your business?</h2>
            <p className="mt-2">DM &quot;START&quot; on Facebook or Instagram, or book a free call and tell us what kind of business you run.</p>
          </div>
        </article>
      </main>
      <Footer content={content} />
    </div>
  )
}
