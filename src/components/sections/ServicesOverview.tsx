import { Link } from 'react-router'
import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextLink } from '@/components/ui/TextLink'
import type { LinkTarget } from '@/types'

interface ServicesOverviewProps {
  eyebrow: string
  title: string
  lead: string
  allLink: LinkTarget
  services: { title: string; summary: string; to: string }[]
}

/**
 * Editorial services list (DESIGN_DIRECTION §3.1, §4.5 compact rows): sticky heading block (5/12)
 * and a hairline list (7/12) with numerals 01–04, title, one-line summary and a trailing arrow.
 * No photos and no cards.
 */
export function ServicesOverview({ eyebrow, title, lead, allLink, services }: ServicesOverviewProps) {
  return (
    <section aria-labelledby="home-services" className="bg-stone py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading id="home-services" eyebrow={eyebrow} title={title} lead={lead} />
          <TextLink to={allLink.to} className="mt-6">
            {allLink.label}
          </TextLink>
        </div>

        <ol className="border-t border-border-subtle lg:col-span-7">
          {services.map((service, index) => (
            <li key={service.to} className="border-b border-border-subtle">
              <Link to={service.to} className="group flex items-start gap-4 py-6 sm:gap-6 md:py-8">
                <span className="w-10 shrink-0 text-h3 font-semibold text-accent-strong tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-h3 font-semibold underline-offset-4 group-hover:underline">{service.title}</h3>
                  <p className="mt-2 text-ink-muted">{service.summary}</p>
                </div>
                <Icon name="arrow-forward" className="mt-1 size-6 text-navy" />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
