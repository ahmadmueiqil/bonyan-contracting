import { useContext, useEffect } from 'react'
import { buildHeadTags, HEAD_TAG_ATTR, type HeadTag } from '@/lib/seo'
import type { Language, PageMeta } from '@/types'
import { SeoCollectorContext } from './seoCollector'

function applyHeadTags(tags: HeadTag[]) {
  document.head.querySelectorAll(`[${HEAD_TAG_ATTR}]`).forEach((node) => node.remove())
  for (const { tag, attrs, text } of tags) {
    if (tag === 'title') {
      document.title = text ?? ''
      continue
    }
    const element = document.createElement(tag)
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value)
    element.setAttribute(HEAD_TAG_ATTR, '')
    if (text !== undefined) element.textContent = text
    document.head.append(element)
  }
}

interface SeoProps {
  meta: PageMeta
  /** `null` only on the bilingual top-level 404. */
  lang: Language | null
}

/**
 * Per-page head metadata. During prerender it reports to the collector (written into the static
 * HTML); in the browser it updates <head> after client-side navigation.
 */
export function Seo({ meta, lang }: SeoProps) {
  const collector = useContext(SeoCollectorContext)
  collector?.collect(meta, lang)

  useEffect(() => {
    applyHeadTags(buildHeadTags(meta, lang))
  }, [meta, lang])

  return null
}
