import { Button } from "@/components/ui/button"
import { Typography } from "./ui/Typography"
import { ctaData } from "@/website-data/ctaData"
import type { SiteContent } from "@/lib/sanity"
import { siteAttr } from "@/lib/sanity-attr"

const CTA = ({ content }: { content?: SiteContent | null }) => {
  return (
    <section
      id={ctaData.id}
      className="relative w-full py-20 px-4 md:px-6 bg-gradient-to-br from-purple-600 via-fuchsia-600 to-pink-500 text-white overflow-hidden"
    >
      <div className="container mx-auto max-w-[700px] text-center space-y-8">
        <div>
          <Typography data-sanity={siteAttr(content,"ctaTitle")} variant="h1" className="animate-fade-up text-center">
            {content?.ctaTitle || ctaData.title}
          </Typography>
          <p data-sanity={siteAttr(content,"ctaDescription")} className="text-white/80 text-base md:text-lg font-light animate-fade-up">
            {content?.ctaDescription || ctaData.description}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={content?.ctaButtonLink || "https://calendly.com/subhan-akram2400/30min"} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="w-full sm:w-auto bg-white text-purple-700 font-semibold hover:bg-white/90 transition">
              {content?.ctaButtonLabel || ctaData.buttonText}
            </Button>
          </a>
          <a href={content?.ctaFacebookLink || "https://www.facebook.com/profile.php?id=61596595530533"} target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border-white/50 text-white">
              {content?.ctaFacebookLabel || "Message Devvore on Facebook"}
            </Button>
          </a>
        </div>
        <p className="text-sm text-white/70">{content?.ctaNote || ctaData.note}</p>
      </div>
    </section>
  )
}

export default CTA
