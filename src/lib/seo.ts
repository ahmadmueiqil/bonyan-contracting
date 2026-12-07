import { navItems } from '@/config/routes'
import { site } from '@/config/site'
import type { Breadcrumb, Language, PageMeta } from '@/types'

export interface HeadTag {
  tag: 'title' | 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  text?: string
}

/** Attribute that marks head tags owned by the SEO layer, so the client can replace them. */
export const HEAD_TAG_ATTR = 'data-seo'

const absoluteUrl = (lang: Language, path: string): string => `${site.url}/${lang}${path}`

/**
 * Full breadcrumb trail (Home first). The single source for both the visible breadcrumbs and
 * the BreadcrumbList JSON-LD, so they always match (REQUIREMENTS §5).
 */
export function getBreadcrumbTrail(items: Breadcrumb[], lang: Language): Breadcrumb[] {
  const home = navItems[0]
  return [{ name: home.label[lang], path: home.path }, ...items]
}

function jsonLd(data: object): HeadTag {
  return { tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(data) }
}

/**
 * All per-page head tags (REQUIREMENTS §11). `lang` is `null` on the bilingual top-level 404.
 * Pure: used by the prerender (serialized to HTML) and by the client (applied to the DOM).
 */
export function buildHeadTags(meta: PageMeta, lang: Language | null): HeadTag[] {
  const siteName = lang ? site.name[lang] : `${site.name.ar} | ${site.name.en}`
  const fullTitle = `${meta.title} | ${siteName}`
  const indexable = site.allowIndexing && !meta.noindex

  const tags: HeadTag[] = [
    { tag: 'title', attrs: {}, text: fullTitle },
    { tag: 'meta', attrs: { name: 'description', content: meta.description } },
    { tag: 'meta', attrs: { name: 'robots', content: indexable ? 'index, follow' : 'noindex, nofollow' } },
  ]

  if (lang === null || meta.path === null) return tags

  const path = meta.path
  const url = absoluteUrl(lang, path)
  const other = lang === 'ar' ? 'en' : 'ar'

  tags.push(
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    ...site.languages.map(
      (l): HeadTag => ({ tag: 'link', attrs: { rel: 'alternate', hreflang: l, href: absoluteUrl(l, path) } }),
    ),
    {
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(site.defaultLanguage, path) },
    },
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: siteName } },
    { tag: 'meta', attrs: { property: 'og:title', content: fullTitle } },
    { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:image', content: `${site.url}${site.ogImagePath}` } },
    { tag: 'meta', attrs: { property: 'og:locale', content: site.ogLocale[lang] } },
    { tag: 'meta', attrs: { property: 'og:locale:alternate', content: site.ogLocale[other] } },
    jsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteName,
      url: absoluteUrl(lang, ''),
      inLanguage: lang,
    }),
  )

  if (meta.breadcrumbs.length > 0) {
    const trail = getBreadcrumbTrail(meta.breadcrumbs, lang)
    tags.push(
      jsonLd({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: absoluteUrl(lang, crumb.path),
        })),
      }),
    )
  }

  return tags
}

const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Serializes head tags for the prerendered HTML. */
export function serializeHeadTags(tags: HeadTag[]): string {
  return tags
    .map(({ tag, attrs, text }) => {
      const attrString = Object.entries({ ...attrs, [HEAD_TAG_ATTR]: '' })
        .map(([key, value]) => (value === '' ? key : `${key}="${escapeHtml(value)}"`))
        .join(' ')
      if (tag === 'meta' || tag === 'link') return `<${tag} ${attrString}>`
      // JSON-LD must not be HTML-escaped; only neutralize "<" so it cannot close the script.
      const body = tag === 'script' ? (text ?? '').replace(/</g, '\\u003c') : escapeHtml(text ?? '')
      return `<${tag} ${attrString}>${body}</${tag}>`
    })
    .join('\n    ')
}
