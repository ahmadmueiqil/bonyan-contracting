import { allPagePaths } from '@/config/routes'
import { site } from '@/config/site'
import type { Direction, Language, Localized } from '@/types'

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (site.languages as readonly string[]).includes(value)
}

export function getDirection(lang: Language): Direction {
  return lang === 'ar' ? 'rtl' : 'ltr'
}

export function otherLanguage(lang: Language): Language {
  return lang === 'ar' ? 'en' : 'ar'
}

/** Picks the active-language value of a `Localized`. */
export function t<T>(value: Localized<T>, lang: Language): T {
  return value[lang]
}

/** Replaces `{name}` placeholders in a template string. */
export function format(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
}

/** Language of a pathname's first segment, or `null` if it has none. */
export function getLanguageFromPath(pathname: string): Language | null {
  const first = pathname.split('/')[1]
  return isLanguage(first) ? first : null
}

/** '/ar/about' -> '/about', '/ar' -> ''. Trailing slashes are dropped. */
export function stripLanguage(pathname: string): string {
  const rest = pathname.replace(/^\/[^/]*/, '').replace(/\/+$/, '')
  return rest
}

/** Builds a language-prefixed path: ('en', '/about') -> '/en/about'. */
export function localizePath(lang: Language, path = ''): string {
  return `/${lang}${path}`
}

/**
 * How a navigation item relates to the current pathname: `current` (this page, gets
 * aria-current="page"), `section` (a page inside it, e.g. a service detail), or `null`.
 * Unknown paths (404, e.g. /ar/projects/project-99) belong to no section, so the client
 * matches the prerendered 404 page, which is rendered at /:lang/404.
 */
export function getNavState(pathname: string, itemPath: string): 'current' | 'section' | null {
  const path = stripLanguage(pathname)
  if (path === itemPath) return 'current'
  if (itemPath !== '' && path.startsWith(`${itemPath}/`) && allPagePaths.includes(path)) return 'section'
  return null
}

/**
 * Href for the language switcher. Swaps only the language prefix of a known page and
 * appends `suffix` (query + hash, added after mount only). Unknown pages (404) link to the
 * target language's home so the href is the same in the prerendered HTML and the client.
 */
export function getSwitchHref(pathname: string, target: Language, suffix = ''): string {
  const path = stripLanguage(pathname)
  if (getLanguageFromPath(pathname) === null || !allPagePaths.includes(path)) {
    return localizePath(target)
  }
  return localizePath(target, path) + suffix
}
