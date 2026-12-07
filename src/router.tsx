import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { pagePaths, projectPath, projectSlugs, servicePath, serviceSlugs } from '@/config/routes'
import { site } from '@/config/site'
import { useRouteFocus } from '@/hooks/useRouteFocus'
import { Home } from '@/pages/Home'

// Route-level code splitting for every page except Home (REQUIREMENTS §10).
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })))
const Services = lazy(() => import('@/pages/Services').then((m) => ({ default: m.Services })))
const ServiceDetail = lazy(() =>
  import('@/pages/ServiceDetail').then((m) => ({ default: m.ServiceDetail })),
)
const Projects = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })))
const ProjectDetail = lazy(() =>
  import('@/pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })),
)
const Faq = lazy(() => import('@/pages/Faq').then((m) => ({ default: m.Faq })))
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })))
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))

// Routes are relative to the language prefix, so strip the leading slash.
const rel = (path: string) => path.slice(1)

/**
 * All routes. Each language gets its own explicit subtree and every slug is listed, so unknown
 * languages and unknown slugs fall through to the 404 routes without runtime checks.
 */
export function AppRoutes() {
  useRouteFocus()

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Navigate to={`/${site.defaultLanguage}`} replace />} />
        {site.languages.map((lang) => (
          <Route key={lang} path={`/${lang}`} element={<Layout lang={lang} />}>
            <Route index element={<Home />} />
            <Route path={rel(pagePaths.about)} element={<About />} />
            <Route path={rel(pagePaths.services)} element={<Services />} />
            {serviceSlugs.map((slug) => (
              <Route key={slug} path={rel(servicePath(slug))} element={<ServiceDetail slug={slug} />} />
            ))}
            <Route path={rel(pagePaths.projects)} element={<Projects />} />
            {projectSlugs.map((slug) => (
              <Route key={slug} path={rel(projectPath(slug))} element={<ProjectDetail slug={slug} />} />
            ))}
            <Route path={rel(pagePaths.faq)} element={<Faq />} />
            <Route path={rel(pagePaths.contact)} element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
