import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextLink } from '@/components/ui/TextLink'
import type { LinkTarget } from '@/types'
import { ProjectTile, type ProjectTileContent } from './ProjectTile'

interface FeaturedProjectsProps {
  eyebrow: string
  title: string
  allLink: LinkTarget
  /** Exactly three: the first is the large tile. */
  projects: [ProjectTileContent, ProjectTileContent, ProjectTileContent]
}

/**
 * Asymmetric photo-led grid (DESIGN_DIRECTION §3.1): one large tile (7/12) and two stacked
 * (5/12) on desktop; first tile full width plus two side by side on tablet; one column on mobile.
 */
export function FeaturedProjects({ eyebrow, title, allLink, projects }: FeaturedProjectsProps) {
  return (
    <section aria-labelledby="home-projects" className="bg-white py-16 md:py-24">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="home-projects" eyebrow={eyebrow} title={title} />
          <TextLink to={allLink.to} className="shrink-0">
            {allLink.label}
          </TextLink>
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {projects.map((project, index) => {
            const large = index === 0
            return (
              <li key={project.to} className={large ? 'md:col-span-2 lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'}>
                <ProjectTile
                  project={project}
                  sizes={large ? '(min-width: 1024px) 700px, 100vw' : '(min-width: 1024px) 500px, (min-width: 768px) 50vw, 100vw'}
                />
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
