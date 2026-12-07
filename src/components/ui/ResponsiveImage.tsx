import { cx } from '@/lib/cx'
import type { ImageAsset } from '@/types'

/** Crops used by the layouts (DESIGN_DIRECTION §5). Omit to fill a parent sized by the layout. */
export type ImageAspect = '16/9' | '4/3' | '3/2'

const aspectClasses: Record<ImageAspect, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
}

interface ResponsiveImageProps {
  /** From the image manifest; `undefined` renders the placeholder block. */
  image: ImageAsset | undefined
  /** Localized alternative text. Empty string = decorative. */
  alt: string
  /** `sizes` attribute matching the layout slot. */
  sizes: string
  aspect?: ImageAspect
  /** Hero only: eager loading with high fetch priority (REQUIREMENTS §10). */
  priority?: boolean
  /** Applied to the image and the placeholder alike (e.g. radius), so layout never shifts. */
  className?: string
}

/**
 * Responsive WebP image with srcset/sizes and intrinsic width/height. When the image is not in
 * the manifest yet, renders a flat stone block with the same box (DESIGN_DIRECTION §4.8).
 */
export function ResponsiveImage({ image, alt, sizes, aspect, priority = false, className }: ResponsiveImageProps) {
  const box = cx('block w-full', aspect ? aspectClasses[aspect] : 'h-full', className)

  if (!image || image.variants.length === 0) {
    return alt ? (
      <div role="img" aria-label={alt} className={cx(box, 'bg-stone')} />
    ) : (
      <div aria-hidden="true" className={cx(box, 'bg-stone')} />
    )
  }

  const { variants } = image
  const fallback = variants.find((v) => v.width >= 960) ?? variants[variants.length - 1]

  return (
    <img
      src={fallback.src}
      srcSet={variants.map((v) => `${v.src} ${v.width}w`).join(', ')}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'auto' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={cx(box, 'bg-stone object-cover object-[center_40%]')}
    />
  )
}
