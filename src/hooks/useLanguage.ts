import { useLocation } from 'react-router'
import { site } from '@/config/site'
import { getLanguageFromPath } from '@/lib/i18n'
import type { Language } from '@/types'

/** Active language from the URL prefix; the default language when there is no prefix. */
export function useLanguage(): Language {
  const { pathname } = useLocation()
  return getLanguageFromPath(pathname) ?? site.defaultLanguage
}
