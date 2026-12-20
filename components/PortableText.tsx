// Minimal Portable Text renderer for blog bodies (headings, paragraphs,
// quotes, bullet/numbered lists, bold/italic/links, images). No extra
// packages; unknown blocks are skipped so a post can never crash the page.
import type { PortableTextBlock } from "@/lib/sanity"

function renderChildren(block: PortableTextBlock) {
  return (block.children ?? []).map((child, i) => {
    let node: React.ReactNode = child.text ?? ""
    const marks = child.marks ?? []
    if (marks.includes("strong")) node = <strong key={i}>{node}</strong>
    if (marks.includes("em")) node = <em key={i}>{node}</em>
    const linkDef = (block.markDefs ?? []).find(
      (d) => d._type === "link" && marks.includes(d._key)
    )
    if (linkDef?.href) {
      node = (
        <a
          key={i}
          href={linkDef.href}
          className="text-purple-700 dark:text-purple-400 underline hover:text-purple-300"
          target={linkDef.href.startsWith("http") ? "_blank" : undefined}
          rel={linkDef.href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {node}
        </a>
      )
    }
    return <span key={i}>{node}</span>
  })
}

export default function PortableText({
  blocks,
}: {
  blocks?: PortableTextBlock[] | null
}) {
  if (!blocks?.length) return null
  const out: React.ReactNode[] = []
  let listBuffer: { type: string; items: PortableTextBlock[] } | null = null

  const flushList = (key: string) => {
    if (!listBuffer) return
    const items = listBuffer.items.map((item, i) => (
      <li key={i} className="ml-6 list-disc">
        {renderChildren(item)}
      </li>
    ))
    out.push(
      listBuffer.type === "number" ? (
        <ol key={key} className="my-4 space-y-2 [&>li]:list-decimal">
          {items}
        </ol>
      ) : (
        <ul key={key} className="my-4 space-y-2">
          {items}
        </ul>
      )
    )
    listBuffer = null
  }

  blocks.forEach((block, i) => {
    if (block._type === "image") {
      flushList(`list-${i}`)
      const src = block.url || block.asset?.url
      if (src) {
        out.push(
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={src}
            alt=""
            className="my-6 w-full rounded-2xl object-cover"
          />
        )
      }
      return
    }
    if (block._type !== "block") return
    if (block.listItem) {
      if (!listBuffer || listBuffer.type !== block.listItem) {
        flushList(`list-${i}`)
        listBuffer = { type: block.listItem, items: [] }
      }
      listBuffer.items.push(block)
      return
    }
    flushList(`list-${i}`)
    const children = renderChildren(block)
    switch (block.style) {
      case "h2":
        out.push(
          <h2 key={i} className="mt-10 mb-4 text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            {children}
          </h2>
        )
        break
      case "h3":
        out.push(
          <h3 key={i} className="mt-8 mb-3 text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">
            {children}
          </h3>
        )
        break
      case "blockquote":
        out.push(
          <blockquote
            key={i}
            className="my-6 border-l-4 border-purple-500 pl-4 italic text-gray-700 dark:text-gray-300"
          >
            {children}
          </blockquote>
        )
        break
      default:
        out.push(
          <p key={i} className="my-4 leading-relaxed text-gray-700 dark:text-gray-300">
            {children}
          </p>
        )
    }
  })
  flushList("list-end")
  return <div>{out}</div>
}
