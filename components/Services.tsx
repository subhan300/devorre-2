
"use client"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import useIntersectionObserver from "@/hooks/useIntersectionObserver"
import { siteAttr } from "@/lib/sanity-attr"
import PageHeaderTitle from "./PageHeaderTtitle"
import { servicesData } from "@/website-data/serviceData"
import Link from "next/link"
import type { SiteContent } from "@/lib/sanity"

const Services = ({ content }: { content?: SiteContent | null }) => {
  const [servicesRef, servicesInView] = useIntersectionObserver()
  const sanityServices =
    content?.services?.filter((s) => s?.title && s?.description) || []
  const serviceItems = sanityServices.length
    ? sanityServices.map((s, i) => ({
        ...servicesData.services[i % servicesData.services.length],
        title: s.title!,
        description: s.description!,
        actionBtn: s.buttonLabel || servicesData.services[i % servicesData.services.length].actionBtn,
        link: s.link || servicesData.services[i % servicesData.services.length].link,
      }))
    : servicesData.services

  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-[#0B0B0E]" ref={servicesRef}>
      <div
        className={`container px-4 md:px-6 transition-all duration-1000 ${
          servicesInView ? "animate-fade-up opacity-100" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-[42px]">
            <PageHeaderTitle titleAttr={siteAttr(content,"servicesTitle")} descriptionAttr={siteAttr(content,"servicesDescription")} badgeAttr={siteAttr(content,"servicesBadge")}
              badge={content?.servicesBadge || servicesData.header.badge}
              title={content?.servicesTitle || servicesData.header.title}
              description={content?.servicesDescription || servicesData.header.description}
            />
          </div>
        </div>

        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceItems.map((service, i) => (
              <div
                key={i}
                className="group relative p-6 rounded-2xl bg-[#F8F6F1] dark:bg-white/5 border border-[#EEEBE4] dark:border-white/10 backdrop-blur-lg shadow-xl transition-all hover:scale-[1.03] hover:shadow-2xl animate-fade-up flex flex-col"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div
                  style={{background:service?.gradient}}
                  className={`w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br  ${service.gradient} shadow-lg mb-4`}
                >
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{service.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 flex-1">{service.description}</p>
               <a
  href={service.link}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 px-0 text-sm hover:bg-transparent hover:text-purple-800 dark:hover:text-purple-300 text-purple-700 dark:text-purple-400 hover:underline inline-flex items-center justify-start gap-1"
>
  {service.actionBtn}
  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
</a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

export default Services
