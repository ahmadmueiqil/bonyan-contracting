import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { PageHeader } from '@/components/layout/PageHeader'
import { Seo } from '@/components/layout/Seo'
import { CtaStrip } from '@/components/sections/CtaStrip'
import { ProjectsGrid } from '@/components/sections/ProjectsGrid'
import { pagePaths, projectPath, projectTypes } from '@/config/routes'
import { projects, projectsPage } from '@/data/projects'
import { closingCtaImage, pageText, projectTypeLabels, ui } from '@/data/ui'
import { useHydrated } from '@/hooks/useHydrated'
import { useLanguage } from '@/hooks/useLanguage'
import { format, localizePath } from '@/lib/i18n'
import { getImage } from '@/lib/images'
import type { Breadcrumb, ProjectType } from '@/types'

/** `?type=` value, or `null` (all) for a missing or unknown value. */
function parseType(value: string | null): ProjectType | null {
  return projectTypes.find((type) => type === value) ?? null
}

/**
 * Projects (DESIGN_DIRECTION §3.5): page header, filter chips + 3/2/1-column grid, CtaStrip.
 * The filter lives in `?type=` (REQUIREMENTS §5) and is applied only after hydration, so the
 * prerendered HTML and the first client render always show all six projects.
 */
export function Projects() {
  const lang = useLanguage()
  const hydrated = useHydrated()
  const [searchParams] = useSearchParams()
  const { hash } = useLocation()
  const navigate = useNavigate()

  const title = pageText.projects.title[lang]
  const breadcrumbs: Breadcrumb[] = [{ name: title, path: pagePaths.projects }]
  const selected = hydrated ? parseType(searchParams.get('type')) : null
  const visible = selected ? projects.filter((project) => project.type === selected) : projects

  // Same path: only the query changes, so route focus/scroll handling does not run.
  const select = (type: ProjectType | null) =>
    navigate({ search: type ? `?type=${type}` : '', hash }, { replace: true, preventScrollReset: true })

  return (
    <>
      <Seo
        lang={lang}
        meta={{ title, description: pageText.projects.description[lang], path: pagePaths.projects, breadcrumbs }}
      />
      <PageHeader breadcrumbs={breadcrumbs} title={title} lead={projectsPage.lead[lang]} />
      <ProjectsGrid
        filter={{
          label: projectsPage.filterLabel[lang],
          options: [
            { value: null, label: projectsPage.all[lang] },
            ...projectTypes.map((type) => ({ value: type, label: projectTypeLabels[type][lang] })),
          ],
          selected,
          onSelect: select,
        }}
        status={format(projectsPage.shown[lang], { count: String(visible.length) })}
        projects={visible.map((project) => ({
          title: project.title[lang],
          typeLabel: projectTypeLabels[project.type][lang],
          city: project.city[lang],
          to: localizePath(lang, projectPath(project.slug)),
          image: getImage(project.cover.name),
          imageAlt: project.cover.alt[lang],
        }))}
      />
      <CtaStrip
        line={projectsPage.ctaLine[lang]}
        action={{ label: ui.requestQuote[lang], to: localizePath(lang, pagePaths.contact) }}
        image={getImage(closingCtaImage)}
      />
    </>
  )
}
