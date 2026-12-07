import { CheckList } from '@/components/ui/CheckList'
import { Container } from '@/components/ui/Container'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import { TextLink } from '@/components/ui/TextLink'
import type { ImageAsset } from '@/types'

interface ServiceFeatureRowsProps {
  services: {
    title: string
    intro: string
    highlights: readonly string[]
    to: string
    image: ImageAsset | undefined
    imageAlt: string
  }[]
  /** Visible link text; the service name is added for screen readers so each link is unique. */
  learnMore: string
}

/**
 * Services page signature (DESIGN_DIRECTION §3.3, §4.5): feature rows with image (4:3) and text
 * side by side, alternating sides from `md`, backgrounds alternating white/stone, hairline between
 * rows. Mobile: image first, then text, no alternation. Text always starts at the reading start.
 */
export function ServiceFeatureRows({ services, learnMore }: ServiceFeatureRowsProps) {
  return (
    <ol>
      {services.map((service, index) => {
        const odd = index % 2 === 1
        return (
          <li key={service.to} className={odd ? 'border-t border-border-subtle bg-stone' : 'border-t border-border-subtle bg-white first:border-t-0'}>
            <Container className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-10 md:py-16 lg:gap-16">
              <div className={odd ? 'md:order-last' : undefined}>
                <ResponsiveImage
                  image={service.image}
                  alt={service.imageAlt}
                  sizes="(min-width: 1200px) 568px, (min-width: 768px) 50vw, 100vw"
                  aspect="4/3"
                  className="rounded-xl"
                />
              </div>
              <div>
                <span className="block text-h3 font-semibold text-accent-strong tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-3 text-h2 font-bold">{service.title}</h2>
                <p className="mt-4 max-w-[60ch] text-ink-muted">{service.intro}</p>
                <CheckList items={service.highlights} className="mt-6" />
                <TextLink to={service.to} className="mt-6">
                  {learnMore}
                  <span className="sr-only">: {service.title}</span>
                </TextLink>
              </div>
            </Container>
          </li>
        )
      })}
    </ol>
  )
}
