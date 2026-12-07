import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { ScrimBackdrop } from '@/components/ui/ScrimBackdrop'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { ImageAsset, LinkTarget } from '@/types'

interface CtaBandProps {
  title: string
  lead?: string
  primary: LinkTarget
  secondary?: LinkTarget
  /**
   * Decorative background under a flat navy scrim (Home, Service detail; D9). If the image is
   * not available, the band stays flat navy.
   */
  image?: ImageAsset
}

/**
 * Closing navy band (DESIGN_DIRECTION §3.1, §3.10): the page's single navy surface. White text,
 * primary button plus optional on-dark button; focus outlines switch to accent on navy.
 */
export function CtaBand({ title, lead, primary, secondary, image }: CtaBandProps) {
  return (
    <section data-surface="dark" aria-labelledby="cta-band" className="relative isolate overflow-hidden bg-navy">
      {image && <ScrimBackdrop image={image} />}
      <Container className="py-16 md:py-24">
        <SectionHeading id="cta-band" title={title} lead={lead} align="center" tone="dark" />
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <ButtonLink to={primary.to} size="lg" arrow>
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink to={secondary.to} size="lg" variant="on-dark">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  )
}
