import { Container } from '@/components/ui/Container'
import { FilterChips } from '@/components/ui/FilterChips'
import type { ProjectType } from '@/types'
import { ProjectTile, type ProjectTileContent } from './ProjectTile'

interface ProjectsGridProps {
  filter: {
    label: string
    options: readonly { value: ProjectType | null; label: string }[]
    selected: ProjectType | null
    onSelect: (value: ProjectType | null) => void
  }
  /** Tiles already filtered by the page. */
  projects: readonly ProjectTileContent[]
  /** Screen-reader announcement of the result, e.g. "Projects shown: 2". */
  status: string
}

/**
 * Projects page signature (DESIGN_DIRECTION §3.5): filter chips row, then a photo-led grid on
 * white: 3 columns on lg+, 2 on md, 1 on mobile.
 */
export function ProjectsGrid({ filter, projects, status }: ProjectsGridProps) {
  return (
    <section aria-label={filter.label} className="bg-white pt-8 pb-16 md:pb-24">
      <Container>
        <FilterChips
          label={filter.label}
          options={filter.options}
          selected={filter.selected}
          onSelect={filter.onSelect}
        />
        <p role="status" className="sr-only">
          {status}
        </p>
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.to}>
              <ProjectTile
                project={project}
                headingLevel="h2"
                sizes="(min-width: 1200px) 368px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
