import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { ScrimBackdrop } from '@/components/ui/ScrimBackdrop'
import { TextLink } from '@/components/ui/TextLink'
import type { ImageAsset, LinkTarget } from '@/types'

interface CtaStripProps {
  line: string
  action: LinkTarget
  /** `button` (default): primary button. `link`: text link (Project detail, DESIGN_DIRECTION §3.6). */
  actionStyle?: 'button' | 'link'
  /** Decorative background under a flat navy scrim (D9). If not available, the strip stays flat navy. */
  image?: ImageAsset
}

/**
 * Compact closing strip (DESIGN_DIRECTION §3.10, D9): one line and an action on an image-backed
 * navy band, the page's single navy surface. It always sits directly above the footer.
 */
export function CtaStrip({ line, action, actionStyle = 'button', image }: CtaStripProps) {
  return (
    <section data-surface="dark" aria-label={line} className="relative isolate overflow-hidden bg-navy">
      {image && <ScrimBackdrop image={image} />}
      <Container className="flex flex-col items-start gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <p className="text-h3 font-semibold text-white">{line}</p>
        {actionStyle === 'link' ? (
          <TextLink to={action.to} tone="dark" className="shrink-0">
            {action.label}
          </TextLink>
        ) : (
          <ButtonLink to={action.to} arrow className="w-full shrink-0 md:w-auto">
            {action.label}
          </ButtonLink>
        )}
      </Container>
    </section>
  )
}
