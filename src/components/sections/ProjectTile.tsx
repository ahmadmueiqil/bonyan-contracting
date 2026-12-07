import { Link } from 'react-router'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import type { ImageAsset } from '@/types'

export interface ProjectTileContent {
  title: string
  typeLabel: string
  city: string
  to: string
  image: ImageAsset | undefined
  imageAlt: string
}

interface ProjectTileProps {
  project: ProjectTileContent
  /** `sizes` attribute matching the tile's grid slot. */
  sizes: string
  /** `h3` under a section H2 (Home), `h2` directly under the page H1 (Projects). Same look. */
  headingLevel?: 'h2' | 'h3'
}

/**
 * Photo-led project tile (DESIGN_DIRECTION §3.1, §3.5): 3:2 image, then type tag, title and
 * sample city below it. No border or shadow. Hover: image scale 1.03 and title underline
 * (motion-safe).
 */
export function ProjectTile({ project, sizes, headingLevel = 'h3' }: ProjectTileProps) {
  const Heading = headingLevel
  return (
    <Link to={project.to} className="group block">
      <div className="overflow-hidden rounded-xl">
        <ResponsiveImage
          image={project.image}
          alt={project.imageAlt}
          aspect="3/2"
          sizes={sizes}
          className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-4 text-small font-semibold text-accent-strong">{project.typeLabel}</p>
      <Heading className="mt-1 text-h3 font-semibold underline-offset-4 group-hover:underline">{project.title}</Heading>
      <p className="mt-1 text-ink-muted">{project.city}</p>
    </Link>
  )
}
