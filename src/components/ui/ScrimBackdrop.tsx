import type { ImageAsset } from '@/types'
import { ResponsiveImage } from './ResponsiveImage'

interface ScrimBackdropProps {
  image: ImageAsset
}

/**
 * Decorative full-bleed image under a flat navy scrim (~75%), the only allowed overlay
 * (DESIGN_DIRECTION §2.2, D9). The parent must be `relative isolate overflow-hidden bg-navy`.
 */
export function ScrimBackdrop({ image }: ScrimBackdropProps) {
  return (
    <>
      <div className="absolute inset-0 -z-20">
        <ResponsiveImage image={image} alt="" sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/75" />
    </>
  )
}
