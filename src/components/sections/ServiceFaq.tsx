import { Container } from '@/components/ui/Container'
import { DisclosureList } from '@/components/ui/DisclosureList'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface ServiceFaqProps {
  title: string
  items: readonly { question: string; answer: string }[]
}

/** Service FAQ (DESIGN_DIRECTION §3.4): stone section, narrow centered column (768px), `<details>` rows. */
export function ServiceFaq({ title, items }: ServiceFaqProps) {
  return (
    <section aria-labelledby="service-faq" className="bg-stone py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="service-faq" title={title} />
          <DisclosureList items={items} className="mt-8" />
        </div>
      </Container>
    </section>
  )
}
