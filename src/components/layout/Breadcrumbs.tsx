import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { ui } from '@/data/ui'
import { useLanguage } from '@/hooks/useLanguage'
import { cx } from '@/lib/cx'
import { localizePath } from '@/lib/i18n'
import { getBreadcrumbTrail } from '@/lib/seo'
import type { Breadcrumb } from '@/types'

interface BreadcrumbsProps {
  /** Trail after Home: pass the same array as `PageMeta.breadcrumbs` so it matches the JSON-LD. */
  items: Breadcrumb[]
}

/**
 * Breadcrumbs for inner pages, placed above the H1 (DESIGN_DIRECTION §4.7). Built from the same
 * trail function as the BreadcrumbList JSON-LD.
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const lang = useLanguage()
  const trail = getBreadcrumbTrail(items, lang)

  return (
    <nav aria-label={ui.breadcrumbLabel[lang]} className="text-small text-ink-muted">
      <ol className="flex min-w-0 items-center gap-1.5">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1
          return (
            <li key={crumb.path} className={cx('flex items-center gap-1.5', last ? 'min-w-0' : 'shrink-0')}>
              {index > 0 && <Icon name="chevron-forward" className="size-4" />}
              {last ? (
                <span aria-current="page" className="truncate">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  to={localizePath(lang, crumb.path)}
                  className="inline-flex min-h-11 items-center text-navy underline-offset-4 hover:underline"
                >
                  {crumb.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
