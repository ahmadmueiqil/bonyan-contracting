import { PageHeader } from '@/components/layout/PageHeader'
import { Seo } from '@/components/layout/Seo'
import { CtaStrip } from '@/components/sections/CtaStrip'
import { ServiceFeatureRows } from '@/components/sections/ServiceFeatureRows'
import { pagePaths, servicePath, serviceSlugs } from '@/config/routes'
import { services, servicesPage } from '@/data/services'
import { closingCtaImage, pageText, ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { localizePath } from '@/lib/i18n'
import { getImage } from '@/lib/images'
import type { Breadcrumb } from '@/types'

/** Services (DESIGN_DIRECTION §3.3): page header, four alternating feature rows, CtaStrip. */
export function Services() {
  const lang = useLanguage()
  const title = pageText.services.title[lang]
  const breadcrumbs: Breadcrumb[] = [{ name: title, path: pagePaths.services }]

  return (
    <>
      <Seo
        lang={lang}
        meta={{ title, description: pageText.services.description[lang], path: pagePaths.services, breadcrumbs }}
      />
      <PageHeader breadcrumbs={breadcrumbs} title={title} lead={servicesPage.lead[lang]} />
      <ServiceFeatureRows
        learnMore={servicesPage.learnMore[lang]}
        services={serviceSlugs.map((slug) => {
          const service = services[slug]
          return {
            title: service.title[lang],
            intro: service.intro[lang],
            highlights: service.included.slice(0, 3).map((item) => item[lang]),
            to: localizePath(lang, servicePath(slug)),
            image: getImage(service.image.name),
            imageAlt: service.image.alt[lang],
          }
        })}
      />
      <CtaStrip
        line={servicesPage.ctaLine[lang]}
        action={{ label: ui.requestQuote[lang], to: localizePath(lang, pagePaths.contact) }}
        image={getImage(closingCtaImage)}
      />
    </>
  )
}
