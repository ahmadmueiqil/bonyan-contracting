import { Seo } from '@/components/layout/Seo'
import { CtaBand } from '@/components/sections/CtaBand'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { HomeHero } from '@/components/sections/HomeHero'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { SampleTestimonials } from '@/components/sections/SampleTestimonials'
import { ServicesOverview } from '@/components/sections/ServicesOverview'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { pagePaths, projectPath, servicePath, serviceSlugs } from '@/config/routes'
import { featuredProjectSlugs, homeCta, homeHero, homeSections, trustItems } from '@/data/home'
import { processSteps } from '@/data/process'
import { projects } from '@/data/projects'
import { services } from '@/data/services'
import { testimonials } from '@/data/testimonials'
import { pageText, projectTypeLabels, ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { localizePath } from '@/lib/i18n'
import { getImage } from '@/lib/images'
import type { Language, Project, ProjectSlug } from '@/types'

function findProject(slug: ProjectSlug): Project {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`Featured project "${slug}" is missing from data/projects.ts`)
  return project
}

function featuredTile(slug: ProjectSlug, lang: Language) {
  const project = findProject(slug)
  return {
    title: project.title[lang],
    typeLabel: projectTypeLabels[project.type][lang],
    city: project.city[lang],
    to: localizePath(lang, projectPath(project.slug)),
    image: getImage(project.cover.name),
    imageAlt: project.cover.alt[lang],
  }
}

/** Home (DESIGN_DIRECTION §3.1): seven sections in the documented order. */
export function Home() {
  const lang = useLanguage()
  const quoteLink = { label: ui.requestQuote[lang], to: localizePath(lang, pagePaths.contact) }
  const [first, second, third] = featuredProjectSlugs
  const [quote1, quote2, quote3] = testimonials

  return (
    <>
      <Seo
        lang={lang}
        meta={{
          title: pageText.home.title[lang],
          description: pageText.home.description[lang],
          path: pagePaths.home,
          breadcrumbs: [],
        }}
      />

      <HomeHero
        headline={homeHero.headline[lang]}
        description={homeHero.description[lang]}
        primary={quoteLink}
        secondary={{ label: homeHero.secondaryCta[lang], to: localizePath(lang, pagePaths.projects) }}
        image={getImage(homeHero.image.name)}
        imageAlt={homeHero.image.alt[lang]}
      />

      <TrustStrip items={trustItems.map((item) => ({ key: item.key, label: item.label[lang] }))} />

      <ServicesOverview
        eyebrow={homeSections.services.eyebrow[lang]}
        title={homeSections.services.title[lang]}
        lead={homeSections.services.lead?.[lang] ?? ''}
        allLink={{ label: homeSections.services.link?.[lang] ?? '', to: localizePath(lang, pagePaths.services) }}
        services={serviceSlugs.map((slug) => ({
          title: services[slug].title[lang],
          summary: services[slug].summary[lang],
          to: localizePath(lang, servicePath(slug)),
        }))}
      />

      <FeaturedProjects
        eyebrow={homeSections.projects.eyebrow[lang]}
        title={homeSections.projects.title[lang]}
        allLink={{ label: homeSections.projects.link?.[lang] ?? '', to: localizePath(lang, pagePaths.projects) }}
        projects={[featuredTile(first, lang), featuredTile(second, lang), featuredTile(third, lang)]}
      />

      <ProcessSteps
        eyebrow={homeSections.process.eyebrow[lang]}
        title={homeSections.process.title[lang]}
        steps={processSteps.map((step) => ({ title: step.title[lang], description: step.description[lang] }))}
      />

      <SampleTestimonials
        eyebrow={homeSections.testimonials.eyebrow[lang]}
        title={homeSections.testimonials.title[lang]}
        sampleLabel={ui.sampleTestimonial[lang]}
        quotes={[quote1.quote[lang], quote2.quote[lang], quote3.quote[lang]]}
      />

      <CtaBand
        title={homeCta.title[lang]}
        lead={homeCta.lead[lang]}
        primary={quoteLink}
        secondary={{ label: homeCta.secondaryCta[lang], to: localizePath(lang, pagePaths.services) }}
        image={getImage(homeCta.image)}
      />
    </>
  )
}
