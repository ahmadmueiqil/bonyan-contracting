import type { SiteConfig } from '@/types'

const FALLBACK_SITE_URL = 'http://localhost:4173'

export const site: SiteConfig = {
  name: { ar: 'بنيان للمقاولات', en: 'Bonyan Contracting' },
  url: (import.meta.env.VITE_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, ''),
  allowIndexing: import.meta.env.VITE_ALLOW_INDEXING === 'true',
  languages: ['ar', 'en'],
  defaultLanguage: 'ar',
  languageNames: { ar: 'العربية', en: 'English' },
  ogLocale: { ar: 'ar_JO', en: 'en_US' },
  ogImagePath: '/og-default.jpg',
  contact: { phone: '+962 7X XXX XXXX', email: 'info@example.com' },
}
