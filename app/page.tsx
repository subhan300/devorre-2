import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Marketing from "@/components/Marketing"
import Features from "@/components/Features"
import Portfolio from "@/components/Portfolio"
import Pricing from "@/components/Pricing"
import Testimonials from "@/components/Testimonials"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"
import { getSanitySiteContent } from "@/lib/sanity"

export default async function Home() {
  // Editable text from Sanity (Site Content document). Null until Sanity
  // is set up, in which case every section uses its built-in text.
  const content = await getSanitySiteContent()
  return (
    <div className="flex flex-col min-h-screen max-w-[1700px] mx-auto">
      <Header content={content} />
      <main className="flex-1">
        <Hero content={content} />
        <Services content={content} />
        <Marketing content={content} />
        <Features content={content} />
        <Portfolio content={content} />
        {/* <Pricing /> */}
        <Testimonials content={content} />
        <CTA content={content} />
      </main>
      <Footer content={content} />
    </div>
  )
}
