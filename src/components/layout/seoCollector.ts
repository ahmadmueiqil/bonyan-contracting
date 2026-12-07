import { createContext } from 'react'
import type { Language, PageMeta } from '@/types'

export interface SeoCollector {
  collect: (meta: PageMeta, lang: Language | null) => void
}

/** Provided only during prerender: `Seo` reports the page's metadata so it can be written into <head>. */
export const SeoCollectorContext = createContext<SeoCollector | null>(null)
