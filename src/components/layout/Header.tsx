import { Link, useLocation } from 'react-router'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { navItems, pagePaths } from '@/config/routes'
import { ui } from '@/data/ui'
import { useScrolled } from '@/hooks/useScrolled'
import { cx } from '@/lib/cx'
import { getNavState, localizePath } from '@/lib/i18n'
import type { Language } from '@/types'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { MobileNav } from './MobileNav'

interface HeaderProps {
  lang: Language
}

/**
 * Sticky light header (DESIGN_DIRECTION §4.1): logo at the start, navigation, language switcher
 * and the "Request a quote" button at the end. Below `lg`: logo, language switcher and the menu
 * toggle. A soft shadow appears once the page is scrolled.
 */
export function Header({ lang }: HeaderProps) {
  const { pathname } = useLocation()
  const scrolled = useScrolled()

  return (
    <header
      className={cx(
        // 64px / 72px including the 1px hairline (border-box).
        'sticky top-0 z-40 h-16 border-b border-border-subtle bg-white/95 lg:h-18',
        'motion-safe:transition-shadow motion-safe:duration-150',
        scrolled && 'shadow-md shadow-navy/5',
      )}
    >
      <Container className="flex h-full items-center gap-4 lg:gap-6">
        <Link to={localizePath(lang)} aria-label={ui.homeLinkLabel[lang]} className="me-auto shrink-0 rounded-md">
          <Logo />
        </Link>

        <nav aria-label={ui.mainNavLabel[lang]} className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => {
              const state = getNavState(pathname, item.path)
              return (
                <li key={item.key}>
                  <Link
                    to={localizePath(lang, item.path)}
                    aria-current={state === 'current' ? 'page' : undefined}
                    className={cx(
                      'inline-flex min-h-11 items-center whitespace-nowrap text-navy underline-offset-[10px]',
                      // Active: weight 600 + 2px accent underline, not color alone.
                      state ? 'font-semibold underline decoration-accent decoration-2' : 'hover:underline',
                    )}
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <LanguageSwitcher />

        <div className="hidden lg:block">
          {/* Navy (secondary): the page's gold primary stays the single gold button per viewport. */}
          <ButtonLink to={localizePath(lang, pagePaths.contact)} variant="secondary" className="whitespace-nowrap">
            {ui.requestQuote[lang]}
          </ButtonLink>
        </div>

        <MobileNav lang={lang} />
      </Container>
    </header>
  )
}
