import { sanityAttr } from "@/lib/sanity-attr"
import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { getAllCaseStudies, getSanitySiteContent } from "@/lib/sanity"

export const metadata: Metadata = {
  title: "Our Work — Case Studies | Devvore",
  description: "Real work for local businesses: the problem, what we did, and the result — in plain words, no invented numbers.",
}
export const revalidate = 60

export default async function WorkPage() {
  const [content, cases] = await Promise.all([getSanitySiteContent(), getAllCaseStudies()])
  return (
    <div className="flex flex-col min-h-screen max-w-[1700px] mx-auto">
      <Header content={content} />
      <main className="flex-1 pt-36 md:pt-44 pb-20">
        <div className="container mx-auto max-w-6xl px-4">
          <p className="font-semibold uppercase tracking-wide text-purple-700 dark:text-purple-400">Case studies</p>
          <h1 className="mt-2 text-4xl md:text-6xl font-bold tracking-[-0.02em] text-gray-900 dark:text-white">Our work, in plain words</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">Every story below is real work: the problem, what we did, and the result we checked. No invented numbers, no fake clients.</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {cases.map((c) => (
              <article key={c.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-xl">
                {c.coverImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.coverImageUrl} alt="" className="h-56 w-full object-cover" />
                ) : (
                  <div className="flex h-56 w-full items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 px-8 text-center text-xl font-semibold text-white">{c.businessType || c.industry || "Devvore Work"}</div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{[c.industry, c.location, c.year].filter(Boolean).join(" · ")}</p>
                  <h2 data-sanity={sanityAttr(c._id, "caseStudy", "title")} className="mt-2 text-2xl font-bold leading-snug text-gray-900 dark:text-white">
                    <Link href={`/work/${c.slug}`} className="hover:text-purple-700">{c.title}</Link>
                  </h2>
                  {c.isExample ? <p className="mt-3 inline-block w-fit rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">Example scenario</p> : null}
                  {c.clientName ? <p className="mt-2 font-medium text-purple-600">{c.clientName}</p> : null}
                  {c.excerpt ? <p className="mt-3 flex-1 text-gray-600 dark:text-gray-400">{c.excerpt}</p> : null}
                  <Link href={`/work/${c.slug}`} className="mt-4 font-medium text-purple-600 hover:text-purple-800">Read the story →</Link>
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
