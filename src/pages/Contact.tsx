import { PageHeader } from '@/components/layout/PageHeader'
import { Seo } from '@/components/layout/Seo'
import { ContactForm } from '@/components/sections/ContactForm'
import { ContactInfo } from '@/components/sections/ContactInfo'
import { Container } from '@/components/ui/Container'
import { pagePaths } from '@/config/routes'
import { site } from '@/config/site'
import { cityOptions, contactFieldLabels, contactPage, projectTypeOptions } from '@/data/contact'
import { pageText, ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import type { Breadcrumb } from '@/types'

/**
 * Contact (DESIGN_DIRECTION §3.8): page header, then on white the display-only form (7/12) and
 * the sample info panel (5/12); stacked below `lg`, form first. No closing band, no WhatsApp.
 */
export function Contact() {
  const lang = useLanguage()
  const title = pageText.contact.title[lang]
  const breadcrumbs: Breadcrumb[] = [{ name: title, path: pagePaths.contact }]

  return (
    <>
      <Seo
        lang={lang}
        meta={{ title, description: pageText.contact.description[lang], path: pagePaths.contact, breadcrumbs }}
      />
      <PageHeader breadcrumbs={breadcrumbs} title={title} lead={contactPage.lead[lang]} />
      <div className="bg-white py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <ContactForm
            className="lg:col-span-7"
            title={contactPage.formTitle[lang]}
            notice={ui.demoFormNotice[lang]}
            labels={{
              name: contactFieldLabels.name[lang],
              phone: contactFieldLabels.phone[lang],
              email: contactFieldLabels.email[lang],
              projectType: contactFieldLabels.projectType[lang],
              city: contactFieldLabels.city[lang],
              message: contactFieldLabels.message[lang],
            }}
            projectTypes={projectTypeOptions.map((option) => ({ value: option.value, label: option.label[lang] }))}
            cities={cityOptions.map((option) => ({ value: option.value, label: option.label[lang] }))}
            choose={contactPage.choose[lang]}
            submitLabel={contactPage.submit[lang]}
            helper={ui.demoFormHelper[lang]}
          />
          <ContactInfo
            className="lg:col-span-5"
            title={contactPage.infoTitle[lang]}
            sampleNote={ui.sampleContactNote[lang]}
            items={[
              { icon: 'pin', label: contactPage.addressLabel[lang], value: contactPage.address[lang] },
              { icon: 'phone', label: ui.phoneLabel[lang], value: site.contact.phone, ltr: true },
              { icon: 'mail', label: ui.emailLabel[lang], value: site.contact.email, ltr: true },
              { icon: 'clock', label: contactPage.hoursLabel[lang], value: contactPage.hours[lang] },
            ]}
            locationCaption={contactPage.locationCaption[lang]}
          />
        </Container>
      </div>
    </>
  )
}
