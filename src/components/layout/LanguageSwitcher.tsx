import { Link, useLocation } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/config/site'
import { useHydrated } from '@/hooks/useHydrated'
import { useLanguage } from '@/hooks/useLanguage'
import { getSwitchHref, otherLanguage } from '@/lib/i18n'

/**
 * Link to the same page in the other language. The prerendered href is path-only; the query
 * string and hash are appended after hydration (REQUIREMENTS §4). The link text is in its own
 * language and carries its own `lang`.
 */
export function LanguageSwitcher() {
  const lang = useLanguage()
  const target = otherLanguage(lang)
  const { pathname, search, hash } = useLocation()
  const hydrated = useHydrated()
  const href = getSwitchHref(pathname, target, hydrated ? search + hash : '')

  return (
    <Link
      to={href}
      lang={target}
      hrefLang={target}
      className="inline-flex min-h-11 items-center gap-1.5 px-1 text-small font-semibold text-ink-muted hover:text-navy hover:underline underline-offset-4"
    >
      <Icon name="globe" className="size-5" />
      {site.languageNames[target]}
    </Link>
  )
}
