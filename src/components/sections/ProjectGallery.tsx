import { Container } from '@/components/ui/Container'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import type { ImageAsset } from '@/types'

interface GalleryImage {
  image: ImageAsset | undefined
  alt: string
}

interface ProjectGalleryProps {
  /** Visually hidden section heading. */
  title: string
  /** Exactly two: cover and detail (REQUIREMENTS §5, D4). */
  images: [GalleryImage, GalleryImage]
}

/**
 * Static two-up gallery on stone (DESIGN_DIRECTION §3.6, §4.6): first image 7/12, second 5/12,
 * both 3:2; stacked full width on mobile with 12px gaps. No lightbox, carousel, zoom or captions.
 */
export function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [first, second] = images
  return (
    <section aria-labelledby="project-gallery" className="bg-stone py-16 md:py-24">
      <Container>
        <h2 id="project-gallery" className="sr-only">
          {title}
        </h2>
        <div className="grid gap-3 lg:grid-cols-12 lg:items-start lg:gap-6">
          <ResponsiveImage
            image={first.image}
            alt={first.alt}
            aspect="3/2"
            sizes="(min-width: 1200px) 660px, (min-width: 1024px) 58vw, 100vw"
            className="rounded-xl lg:col-span-7"
          />
          <ResponsiveImage
            image={second.image}
            alt={second.alt}
            aspect="3/2"
            sizes="(min-width: 1200px) 470px, (min-width: 1024px) 42vw, 100vw"
            className="rounded-xl lg:col-span-5"
          />
        </div>
      </Container>
    </section>
  )
}
