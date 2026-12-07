import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Seo } from '@/components/layout/Seo'
import { CtaBand } from '@/components/sections/CtaBand'
import { ServiceFaq } from '@/components/sections/ServiceFaq'
import { ServiceHeader } from '@/components/sections/ServiceHeader'
import { ServiceIncluded } from '@/components/sections/ServiceIncluded'
import { ServiceSteps } from '@/components/sections/ServiceSteps'
import { Container } from '@/components/ui/Container'
import { navItems, pagePaths, servicePath, serviceSlugs } from '@/config/routes'
import { serviceDetailText as text, services } from '@/data/services'
import { closingCtaImage, pageText, ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { format, localizePath } from '@/lib/i18n'
import { getImage } from '@/lib/images'
import type { Breadcrumb, ServiceSlug } from '@/types'

interface ServiceDetailProps {
  slug: ServiceSlug
}

/**
 * Service detail (DESIGN_DIRECTION §3.4): breadcrumbs, banner and title block, what's included,
 * delivery timeline, service FAQ, image-backed navy CtaBand (the page's single navy band, D9).
 */
export function ServiceDetail({ slug }: ServiceDetailProps) {
  const lang = useLanguage()
  const service = services[slug]
  const name = service.title[lang]
  const number = String(serviceSlugs.indexOf(slug) + 1).padStart(2, '0')
  const servicesLabel = navItems.find((item) => item.key === 'services')?.label[lang] ?? ''
  const breadcrumbs: Breadcrumb[] = [
    { name: servicesLabel, path: pagePaths.services },
    { name, path: servicePath(slug) },
  ]

  return (
    <>
      <Seo
        lang={lang}
        meta={{
          title: format(pageText.serviceDetail.title[lang], { name }),
          description: format(pageText.serviceDetail.description[lang], { name }),
          path: servicePath(slug),
          breadcrumbs,
        }}
      />
      <Container className="py-6 md:py-8">
        <Breadcrumbs items={breadcrumbs} />
      </Container>
      <ServiceHeader
        eyebrow={format(text.eyebrow[lang], { number })}
        title={name}
        lead={service.intro[lang]}
        image={getImage(service.image.name)}
        imageAlt={service.image.alt[lang]}
        glance={{
          title: text.glanceTitle[lang],
          facts: [
            { label: text.suitedTo[lang], value: service.glance.suitedTo[lang] },
            { label: text.startsWith[lang], value: service.glance.startsWith[lang] },
            { label: text.youReceive[lang], value: service.glance.youReceive[lang] },
          ],
        }}
      />
      <ServiceIncluded title={text.includedTitle[lang]} items={service.included.map((item) => item[lang])} />
      <ServiceSteps
        title={text.stepsTitle[lang]}
        steps={service.steps.map((step) => ({ title: step.title[lang], description: step.description[lang] }))}
      />
      <ServiceFaq
        title={text.faqTitle[lang]}
        items={service.faqs.map((faq) => ({ question: faq.question[lang], answer: faq.answer[lang] }))}
      />
      <CtaBand
        title={service.ctaTitle[lang]}
        primary={{ label: ui.requestQuote[lang], to: localizePath(lang, pagePaths.contact) }}
        image={getImage(closingCtaImage)}
      />
    </>
  )
}
