// Core types. Imports nothing from the app (REQUIREMENTS §8).
// Content types are kept minimal; fields are added in the milestone that builds each page.

export type Language = 'ar' | 'en'

export type Direction = 'rtl' | 'ltr'

/** A value in both languages. A missing language is a compile error. */
export type Localized<T = string> = { ar: T; en: T }

/** Page keys for the six top-level pages. */
export type PageKey = 'home' | 'about' | 'services' | 'projects' | 'faq' | 'contact'

/** Service slugs are fixed (REQUIREMENTS §3). */
export type ServiceSlug = 'new-construction' | 'finishing' | 'renovation' | 'supervision'

/** Project slugs. PROVISIONAL until project content is written in M4. */
export type ProjectSlug =
  | 'project-1'
  | 'project-2'
  | 'project-3'
  | 'project-4'
  | 'project-5'
  | 'project-6'

/** Project filter values used in `?type=` (REQUIREMENTS §5). */
export type ProjectType = 'new-build' | 'finishing' | 'renovation'

export interface NavItem {
  key: PageKey
  /** Language-neutral path: '' for home, otherwise '/about' etc. */
  path: string
  label: Localized
}

/** Base names of the delivered images (IMAGE_PROMPTS.md). */
export type ImageName =
  | 'hero'
  | 'about'
  | 'cta-bg'
  | 'service-construction'
  | 'service-finishing'
  | 'service-renovation'
  | 'service-supervision'
  | `project-${1 | 2 | 3 | 4 | 5 | 6}-${'cover' | 'detail'}`

/** An image reference in content data: manifest name plus bilingual alt text. */
export interface ImageRef {
  name: ImageName
  alt: Localized
}

export interface Service {
  slug: ServiceSlug
  title: Localized
  /** One-line summary (Home services list). */
  summary: Localized
  /** Two-sentence introduction (Services page row, Service detail lead). */
  intro: Localized
  image: ImageRef
  /** "At a glance" facts: qualitative only, never durations, prices or statistics. */
  glance: { suitedTo: Localized; startsWith: Localized; youReceive: Localized }
  /** What's included (max 6). The first three are shown on the Services page. */
  included: readonly Localized[]
  /** How we deliver this service: four steps. */
  steps: readonly ProcessStep[]
  /** Service FAQ: 3–4 questions. */
  faqs: readonly FaqItem[]
  /** Heading of the closing navy band. */
  ctaTitle: Localized
}

/** Sample project. All projects are fictional concepts (REQUIREMENTS §2). */
export interface Project {
  slug: ProjectSlug
  type: ProjectType
  title: Localized
  /** One-line summary. */
  summary: Localized
  /** Sample city. */
  city: Localized
  /** Short scope phrase for the facts bar. */
  scope: Localized
  /** "Project summary" paragraph (sticky aside on the detail page). */
  overview: Localized
  /** Narrative blocks: text only, no numbers or invented statistics (REQUIREMENTS §5). */
  challenge: Localized
  solution: Localized
  result: Localized
  cover: ImageRef
  detail: ImageRef
}

/** Clearly labelled sample testimonial: quote only, no names or photos (REQUIREMENTS §2). */
export interface Testimonial {
  quote: Localized
}

/** A resolved link passed to sections: label in the active language, language-prefixed path. */
export interface LinkTarget {
  label: string
  to: string
}

/** Trust-strip items: process promises, never credentials or statistics. */
export type TrustKey = 'detail' | 'planning' | 'quality' | 'communication'

export interface TrustItem {
  key: TrustKey
  label: Localized
}

export interface FaqItem {
  question: Localized
  answer: Localized
}

/** A titled group of questions on the FAQ page. */
export interface FaqGroup {
  title: Localized
  items: readonly FaqItem[]
}

export interface TeamMember {
  name: Localized
  role: Localized
  initials: Localized
}

/** A company value (About page): short title and one line. No claims or statistics. */
export interface CompanyValue {
  title: Localized
  description: Localized
}

export interface ProcessStep {
  title: Localized
  description: Localized
}

export interface SiteConfig {
  name: Localized
  /** Absolute URL, no trailing slash. */
  url: string
  allowIndexing: boolean
  languages: readonly Language[]
  defaultLanguage: Language
  /** Self-names shown by the language switcher ("العربية", "English"). */
  languageNames: Record<Language, string>
  ogLocale: Record<Language, string>
  ogImagePath: string
  /** Obvious placeholders, shown as plain text only (REQUIREMENTS §2). */
  contact: { phone: string; email: string }
}

/** One responsive image, as described by the generated manifest (M7). */
export interface ImageAsset {
  /** Intrinsic size of the largest variant (sets width/height to prevent layout shift). */
  width: number
  height: number
  /** WebP variants, smallest first. */
  variants: { src: string; width: number }[]
}

export interface Breadcrumb {
  /** Resolved name in the active language. */
  name: string
  /** Language-neutral path ('' = home). */
  path: string
}

/** SEO metadata of one rendered page, resolved in the active language. */
export interface PageMeta {
  title: string
  description: string
  /** Language-neutral path ('' = home). `null` for 404 pages (no canonical/hreflang). */
  path: string | null
  /** Trail after Home. Empty on Home and 404. */
  breadcrumbs: Breadcrumb[]
  /** Forces noindex regardless of the site setting (404 pages). */
  noindex?: boolean
}
