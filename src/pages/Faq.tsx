import { PageHeader } from '@/components/layout/PageHeader'
import { Seo } from '@/components/layout/Seo'
import { FaqAside } from '@/components/sections/FaqAside'
import { FaqGroups } from '@/components/sections/FaqGroups'
import { Container } from '@/components/ui/Container'
import { pagePaths } from '@/config/routes'
import { faqGroups, faqPage } from '@/data/faq'
import { pageText, ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { localizePath } from '@/lib/i18n'
import type { Breadcrumb } from '@/types'

/**
 * FAQ (DESIGN_DIRECTION §3.7): page header, then on white the grouped questions (8/12) with a
 * sticky aside (4/12) that drops below the list under `lg`. No closing band: the aside is the CTA.
 */
export function Faq() {
  const lang = useLanguage()
  const title = pageText.faq.title[lang]
  const breadcrumbs: Breadcrumb[] = [{ name: title, path: pagePaths.faq }]

  return (
    <>
      <Seo
        lang={lang}
        meta={{ title, description: pageText.faq.description[lang], path: pagePaths.faq, breadcrumbs }}
      />
      <PageHeader breadcrumbs={breadcrumbs} title={title} lead={faqPage.lead[lang]} />
      <div className="bg-white py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <FaqGroups
            className="lg:col-span-8"
            groups={faqGroups.map((group) => ({
              title: group.title[lang],
              items: group.items.map((item) => ({ question: item.question[lang], answer: item.answer[lang] })),
            }))}
          />
          <FaqAside
            className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
            title={faqPage.asideTitle[lang]}
            text={faqPage.asideText[lang]}
            action={{ label: ui.requestQuote[lang], to: localizePath(lang, pagePaths.contact) }}
          />
        </Container>
      </div>
    </>
  )
}
