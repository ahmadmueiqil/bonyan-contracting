import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import type { ImageAsset, LinkTarget } from '@/types'

interface HomeHeroProps {
  headline: string
  description: string
  primary: LinkTarget
  secondary: LinkTarget
  image: ImageAsset | undefined
  imageAlt: string
}

/**
 * Split hero (DESIGN_DIRECTION §3.1): text 5/12 at the reading start, image 7/12 bleeding to the
 * viewport edge on desktop with rounded inner corners. Below `lg` the image comes first
 * (16:9 tablet, 4:3 mobile). The image is the page's only eager, high-priority image.
 */
export function HomeHero({ headline, description, primary, secondary, image, imageAlt }: HomeHeroProps) {
  return (
    <section className="relative flex flex-col bg-white">
      <Container className="lg:flex lg:min-h-[min(85vh,720px)] lg:items-center">
        <div className="py-10 md:py-12 lg:w-5/12 lg:py-16 lg:pe-12">
          <h1 className="text-display font-bold">{headline}</h1>
          <p className="mt-6 max-w-[60ch] text-lead text-ink-muted">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to={primary.to} size="lg" arrow>
              {primary.label}
            </ButtonLink>
            <ButtonLink to={secondary.to} size="lg" variant="outline">
              {secondary.label}
            </ButtonLink>
          </div>
        </div>
      </Container>

      <div className="order-first lg:absolute lg:inset-y-0 lg:end-0 lg:order-none lg:hero-bleed-start">
        <ResponsiveImage
          image={image}
          alt={imageAlt}
          sizes="(min-width: 1024px) 60vw, 100vw"
          priority
          className="aspect-[4/3] md:aspect-video lg:aspect-auto lg:rounded-s-xl"
        />
      </div>
    </section>
  )
}
