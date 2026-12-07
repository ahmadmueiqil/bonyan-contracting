import { CheckList } from '@/components/ui/CheckList'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface ServiceIncludedProps {
  title: string
  items: readonly string[]
}

/** "What's included" (DESIGN_DIRECTION §3.4): stone section, two-column checklist with hairlines. */
export function ServiceIncluded({ title, items }: ServiceIncludedProps) {
  return (
    <section aria-labelledby="service-included" className="bg-stone py-16 md:py-24">
      <Container>
        <SectionHeading id="service-included" title={title} />
        <CheckList items={items} variant="ruled" className="mt-10" />
      </Container>
    </section>
  )
}
