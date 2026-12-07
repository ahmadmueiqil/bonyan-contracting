import { PageHeader } from '@/components/layout/PageHeader'
import { Seo } from '@/components/layout/Seo'
import { AboutStory } from '@/components/sections/AboutStory'
import { AboutValues } from '@/components/sections/AboutValues'
import { CredentialPlaceholders } from '@/components/sections/CredentialPlaceholders'
import { CtaStrip } from '@/components/sections/CtaStrip'
import { TeamGrid } from '@/components/sections/TeamGrid'
import { pagePaths } from '@/config/routes'
import { aboutCredentials, aboutImage, aboutPage, aboutStory, aboutTeam, aboutValues } from '@/data/about'
import { team } from '@/data/team'
import { closingCtaImage, pageText, ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { localizePath } from '@/lib/i18n'
import { getImage } from '@/lib/images'
import type { Breadcrumb } from '@/types'

/**
 * About (DESIGN_DIRECTION §3.2): page header, wide image and story (with the vision as a pull
 * sentence), numbered values, sample leadership team, sample credentials placeholders, CtaStrip.
 */
export function About() {
  const lang = useLanguage()
  const title = pageText.about.title[lang]
  const breadcrumbs: Breadcrumb[] = [{ name: title, path: pagePaths.about }]

  return (
    <>
      <Seo
        lang={lang}
        meta={{ title, description: pageText.about.description[lang], path: pagePaths.about, breadcrumbs }}
      />
      <PageHeader breadcrumbs={breadcrumbs} title={title} lead={aboutPage.lead[lang]} />
      <AboutStory
        image={{ image: getImage(aboutImage.name), alt: aboutImage.alt[lang] }}
        eyebrow={aboutStory.eyebrow[lang]}
        title={aboutStory.title[lang]}
        paragraphs={aboutStory.paragraphs.map((p) => p[lang])}
        vision={{ label: aboutStory.visionLabel[lang], text: aboutStory.vision[lang] }}
      />
      <AboutValues
        eyebrow={aboutValues.eyebrow[lang]}
        title={aboutValues.title[lang]}
        values={aboutValues.items.map((value) => ({
          title: value.title[lang],
          description: value.description[lang],
        }))}
      />
      <TeamGrid
        eyebrow={aboutTeam.eyebrow[lang]}
        title={aboutTeam.title[lang]}
        lead={aboutTeam.lead[lang]}
        sampleLabel={ui.sampleLabel[lang]}
        members={team.map((member) => ({
          name: member.name[lang],
          role: member.role[lang],
          initials: member.initials[lang],
        }))}
      />
      <CredentialPlaceholders
        eyebrow={aboutCredentials.eyebrow[lang]}
        title={aboutCredentials.title[lang]}
        lead={aboutCredentials.lead[lang]}
        items={aboutCredentials.items.map((item) => item[lang])}
        placeholder={aboutCredentials.placeholder[lang]}
      />
      <CtaStrip
        line={aboutPage.ctaLine[lang]}
        action={{ label: ui.requestQuote[lang], to: localizePath(lang, pagePaths.contact) }}
        image={getImage(closingCtaImage)}
      />
    </>
  )
}
