import type { Localized, NavItem, PageKey, ProjectSlug, ProjectType, ServiceSlug } from '@/types'

/** Language-neutral paths of the top-level pages ('' = home). */
export const pagePaths: Record<PageKey, string> = {
  home: '',
  about: '/about',
  services: '/services',
  projects: '/projects',
  faq: '/faq',
  contact: '/contact',
}

/** Main navigation, in display order. Labels are defined here once (REQUIREMENTS §4). */
export const navItems: readonly NavItem[] = [
  { key: 'home', path: pagePaths.home, label: { ar: 'الرئيسية', en: 'Home' } },
  { key: 'about', path: pagePaths.about, label: { ar: 'من نحن', en: 'About' } },
  { key: 'services', path: pagePaths.services, label: { ar: 'خدماتنا', en: 'Services' } },
  { key: 'projects', path: pagePaths.projects, label: { ar: 'مشاريعنا', en: 'Projects' } },
  { key: 'faq', path: pagePaths.faq, label: { ar: 'الأسئلة الشائعة', en: 'FAQ' } },
  { key: 'contact', path: pagePaths.contact, label: { ar: 'تواصل معنا', en: 'Contact' } },
]

export const serviceSlugs: readonly ServiceSlug[] = [
  'new-construction',
  'finishing',
  'renovation',
  'supervision',
]

/** Service names (REQUIREMENTS §3), used as navigation labels (footer) and as service titles. */
export const serviceLabels: Record<ServiceSlug, Localized> = {
  'new-construction': { ar: 'إنشاء المباني السكنية الجديدة', en: 'New residential construction' },
  finishing: { ar: 'أعمال التشطيب والديكور الداخلي', en: 'Finishing & interior works' },
  renovation: { ar: 'الترميم والتجديد', en: 'Renovation & restoration' },
  supervision: { ar: 'الإشراف الهندسي', en: 'Engineering supervision' },
}

/** PROVISIONAL until project content is written in M4. */
export const projectSlugs: readonly ProjectSlug[] = [
  'project-1',
  'project-2',
  'project-3',
  'project-4',
  'project-5',
  'project-6',
]

export const projectTypes: readonly ProjectType[] = ['new-build', 'finishing', 'renovation']

export const servicePath = (slug: ServiceSlug): string => `${pagePaths.services}/${slug}`

export const projectPath = (slug: ProjectSlug): string => `${pagePaths.projects}/${slug}`

/** Every routable language-neutral path (16 per language). */
export const allPagePaths: readonly string[] = [
  ...Object.values(pagePaths),
  ...serviceSlugs.map(servicePath),
  ...projectSlugs.map(projectPath),
]
