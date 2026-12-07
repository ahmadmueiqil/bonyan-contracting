// Build-time render entry, used only by scripts/prerender.mjs (never shipped to the browser).
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import { SeoCollectorContext, type SeoCollector } from '@/components/layout/seoCollector'
import { allPagePaths } from '@/config/routes'
import { site } from '@/config/site'
import { getDirection, localizePath } from '@/lib/i18n'
import { buildHeadTags, serializeHeadTags } from '@/lib/seo'
import { AppRoutes } from '@/router'
import type { Direction, Language, PageMeta } from '@/types'

export interface PrerenderTarget {
  /** URL rendered by the router. */
  url: string
  /** Output file, relative to dist/ (no trailing-slash convention: /ar/about -> ar/about.html). */
  file: string
}

export interface RenderResult {
  appHtml: string
  headHtml: string
  lang: Language
  dir: Direction
}

/** Every static page: 16 per language, a 404 per language, and the bilingual top-level 404. */
export function getPrerenderTargets(): PrerenderTarget[] {
  const targets: PrerenderTarget[] = []
  for (const lang of site.languages) {
    for (const path of allPagePaths) {
      const url = localizePath(lang, path)
      targets.push({ url, file: `${url.slice(1)}.html` })
    }
    targets.push({ url: localizePath(lang, '/404'), file: `${lang}/404.html` })
  }
  targets.push({ url: '/404', file: '404.html' })
  return targets
}

export async function render(url: string): Promise<RenderResult> {
  let collected: { meta: PageMeta; lang: Language | null } | null = null
  const collector: SeoCollector = {
    collect: (meta, lang) => {
      collected = { meta, lang }
    },
  }

  const { prelude } = await prerender(
    <StrictMode>
      <SeoCollectorContext.Provider value={collector}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SeoCollectorContext.Provider>
    </StrictMode>,
    // Emit every completed Suspense boundary inline. React outlines boundaries larger than this
    // size (default ~12.5 KB) into hidden segments moved by an inline script, which leaves the
    // page content invisible without JavaScript and out of document order in the raw HTML.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  const appHtml = await new Response(prelude).text()

  const result = collected as { meta: PageMeta; lang: Language | null } | null
  if (!result) throw new Error(`No <Seo> rendered for ${url}`)

  // The bilingual 404 has no language; its document defaults to Arabic/RTL, and each block
  // carries its own lang/dir.
  const lang = result.lang ?? site.defaultLanguage
  return {
    appHtml,
    headHtml: serializeHeadTags(buildHeadTags(result.meta, result.lang)),
    lang,
    dir: getDirection(lang),
  }
}

/** Static fallback for `/` in case the `_redirects` rule is not applied. */
export function renderRootRedirect(): string {
  const target = localizePath(site.defaultLanguage)
  return `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="${site.url}${target}" />
    <title>${site.name.ar} | ${site.name.en}</title>
  </head>
  <body>
    <p><a href="/ar" lang="ar">${site.languageNames.ar}</a> · <a href="/en" lang="en">${site.languageNames.en}</a></p>
  </body>
</html>
`
}
