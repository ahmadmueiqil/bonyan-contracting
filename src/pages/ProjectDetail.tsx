import { PageHeader } from '@/components/layout/PageHeader'
import { Seo } from '@/components/layout/Seo'
import { CtaStrip } from '@/components/sections/CtaStrip'
import { ProjectFacts } from '@/components/sections/ProjectFacts'
import { ProjectGallery } from '@/components/sections/ProjectGallery'
import { ProjectStory } from '@/components/sections/ProjectStory'
import { navItems, pagePaths, projectPath } from '@/config/routes'
import { projectDetailText as text, projects } from '@/data/projects'
import { closingCtaImage, pageText, projectTypeLabels } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { format, localizePath } from '@/lib/i18n'
import { getImage } from '@/lib/images'
import type { Breadcrumb, Project, ProjectSlug } from '@/types'

interface ProjectDetailProps {
  slug: ProjectSlug
}

function findProject(slug: ProjectSlug): Project {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`Project "${slug}" is missing from data/projects.ts`)
  return project
}

/**
 * Project detail (DESIGN_DIRECTION §3.6): breadcrumbs, H1 and one-line summary, facts bar, cover
 * image, Challenge / Solution / Result narrative, two-image gallery (no lightbox), CtaStrip with a
 * text link back to all projects.
 */
export function ProjectDetail({ slug }: ProjectDetailProps) {
  const lang = useLanguage()
  const project = findProject(slug)
  const name = project.title[lang]
  const summary = project.summary[lang]
  const projectsLabel = navItems.find((item) => item.key === 'projects')?.label[lang] ?? ''
  const breadcrumbs: Breadcrumb[] = [
    { name: projectsLabel, path: pagePaths.projects },
    { name, path: projectPath(slug) },
  ]
  const cover = { image: getImage(project.cover.name), alt: project.cover.alt[lang] }
  const detail = { image: getImage(project.detail.name), alt: project.detail.alt[lang] }

  return (
    <>
      <Seo
        lang={lang}
        meta={{
          title: format(pageText.projectDetail.title[lang], { name }),
          description: format(pageText.projectDetail.description[lang], { summary }),
          path: projectPath(slug),
          breadcrumbs,
        }}
      />
      <PageHeader breadcrumbs={breadcrumbs} title={name} lead={summary}>
        <ProjectFacts
          className="mt-10"
          facts={[
            { label: text.type[lang], value: projectTypeLabels[project.type][lang] },
            { label: text.location[lang], value: project.city[lang] },
            { label: text.scope[lang], value: project.scope[lang] },
          ]}
        />
      </PageHeader>
      <ProjectStory
        cover={cover}
        summary={{ title: text.summaryTitle[lang], text: project.overview[lang] }}
        blocks={[
          { title: text.challenge[lang], text: project.challenge[lang] },
          { title: text.solution[lang], text: project.solution[lang] },
          { title: text.result[lang], text: project.result[lang] },
        ]}
      />
      <ProjectGallery title={text.galleryTitle[lang]} images={[cover, detail]} />
      <CtaStrip
        line={text.ctaLine[lang]}
        action={{ label: text.allProjects[lang], to: localizePath(lang, pagePaths.projects) }}
        actionStyle="link"
        image={getImage(closingCtaImage)}
      />
    </>
  )
}
