"use client"

import { ReactElement, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import useIntersectionObserver from "@/hooks/useIntersectionObserver"
import PortfolioModal from "./PortfolioModal"
import { Typography } from "./ui/Typography"
import { siteAttr } from "@/lib/sanity-attr"
import PageHeaderTitle from "./PageHeaderTtitle"
import { portfolioHeader,portfolioProjects } from "@/website-data/portfolioData"
import { ApexcareproDashboard } from "@/app/assets"
import Image from "next/image"
import type { SiteContent } from "@/lib/sanity"

interface Project {
  id: number
  title: string
  category: string
  description: string
  technologies: string[]
  liveUrl: string
  githubUrl: string,
  isImage?:boolean,
  image:any,
  modalImages?: any[],
}

const Portfolio = ({ content }: { content?: SiteContent | null }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [portfolioRef, portfolioInView] = useIntersectionObserver()
  const sanityProjects =
    content?.portfolioProjects?.filter((p) => p?.title && p?.description) ||
    []
  const projects: Project[] = sanityProjects.length
    ? sanityProjects.map((p, i) => {
        const fallback =
          portfolioProjects[i % portfolioProjects.length] as any
        return {
          id: i + 1,
          title: p.title!,
          category: p.category || fallback.category,
          description: p.description!,
          technologies: p.technologies?.length
            ? p.technologies
            : fallback.technologies,
          liveUrl: p.liveUrl || fallback.liveUrl,
          githubUrl: p.githubUrl || fallback.githubUrl,
          image: p.imageUrl || fallback.image,
          modalImages: p.modalImageUrls?.length
            ? p.modalImageUrls
            : fallback.modalImages,
        }
      })
    : (portfolioProjects as any)
 
  return (
    <>
      <section
        id="portfolio"
        ref={portfolioRef}
        className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-[#0B0B0E]"
      >
        <div
          className={`container px-4 md:px-6 transition-all duration-1000 ${
            portfolioInView ? "animate-fade-up opacity-100" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <PageHeaderTitle titleAttr={siteAttr(content,"portfolioTitle")} descriptionAttr={siteAttr(content,"portfolioDescription")} badgeAttr={siteAttr(content,"portfolioBadge")}
              badge={content?.portfolioBadge || portfolioHeader.badge}
              title={content?.portfolioTitle || portfolioHeader.title}
              description={
                content?.portfolioDescription || portfolioHeader.description
              }
            />
          </div>
          <div className="flex flex-start gap-[22px] mt-[22px] flex-wrap">
            {projects.map((project) => (
             <Card
                key={project.id}
                className="group w-full sm:w-[48%] xl:w-[32%] cursor-pointer overflow-hidden border-0 !border-none bg-transparent shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105"
                onClick={() => setSelectedProject(project)}
              >

                <div className="relative overflow-hidden">
                   <div className="bg-gray-100 dark:bg-white/10 h-[280px]">
                      {typeof project.image === "string" ? (
                        // Sanity-hosted image URL
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          className="w-full h-full object-cover object-left transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          className="w-full h-full object-cover object-left transition-transform duration-500 group-hover:scale-110"
                        />
                      )}
                   </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-block px-2 py-1 bg-primary rounded text-xs font-medium mb-2">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6 min-h-[200px] bg-white dark:bg-white/5">
                  <Typography variant={"h6"} className="font-bold mb-2 text-gray-900 dark:text-white transition-colors">
                    {project.title}
                  </Typography>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-200 dark:bg-white/10 text-xs rounded-full text-gray-700 dark:text-gray-300">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-400  text-xs rounded-full text-foreground">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {selectedProject && (
        <PortfolioModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  )
}

export default Portfolio
