import { Container } from '@/components/ui/Container'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { ImageAsset } from '@/types'

interface ServiceHeaderProps {
  eyebrow: string
  title: string
  lead: string
  image: ImageAsset | undefined
  imageAlt: string
  glance: { title: string; facts: { label: string; value: string }[] }
}

/**
 * Service detail opening (DESIGN_DIRECTION §3.4): full-width banner (16:9, 4:3 on mobile), then a
 * 7/5 title block with eyebrow, H1 and lead at the start and a small "At a glance" list at the end.
 * The page renders the breadcrumbs above it. Followed by a hairline.
 */
export function ServiceHeader({ eyebrow, title, lead, image, imageAlt, glance }: ServiceHeaderProps) {
  return (
    <div className="border-b border-border-subtle">
      <Container className="pb-12 md:pb-16">
        <ResponsiveImage
          image={image}
          alt={imageAlt}
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="aspect-[4/3] rounded-xl md:aspect-video"
        />
        <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-12">
          <SectionHeading level="h1" eyebrow={eyebrow} title={title} lead={lead} className="lg:col-span-7" />
          <section aria-labelledby="service-glance" className="lg:col-span-5 lg:pt-8">
            <h2 id="service-glance" className="text-small font-semibold text-navy">
              {glance.title}
            </h2>
            <dl className="mt-3 border-t border-border-subtle">
              {glance.facts.map((fact) => (
                <div key={fact.label} className="border-b border-border-subtle py-3">
                  <dt className="text-small text-ink-muted">{fact.label}</dt>
                  <dd className="mt-1 text-ink-muted">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </Container>
    </div>
  )
}
