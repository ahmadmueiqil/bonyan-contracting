import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { navItems, pagePaths } from '@/config/routes'
import { ui } from '@/data/ui'
import { cx } from '@/lib/cx'
import { getNavState, localizePath } from '@/lib/i18n'
import type { Language } from '@/types'

interface MobileNavProps {
  lang: Language
}

const PANEL_ID = 'mobile-nav'

/**
 * Navigation below `lg` (DESIGN_DIRECTION §4.2): a non-modal disclosure, a toggle button and a
 * dropdown panel under the header. No focus trap and no scrim. Closes on Esc, on link click and
 * on toggle, returning focus to the toggle. Must be rendered inside the (positioned) header.
 */
export function MobileNav({ lang }: MobileNavProps) {
  const { pathname } = useLocation()
  // The menu belongs to the page it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeAndFocusToggle = () => {
    setOpenOn(null)
    toggleRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenOn(null)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpenOn(open ? null : pathname)}
        className="inline-flex size-11 items-center justify-center rounded-md text-navy hover:bg-navy/5"
      >
        <Icon name={open ? 'close' : 'menu'} />
        <span className="sr-only">{ui.menuButton[lang]}</span>
      </button>

      <div
        id={PANEL_ID}
        className={cx(
          'absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border-subtle bg-white shadow-md shadow-navy/5',
          'motion-safe:transition-[opacity,transform,visibility] motion-safe:duration-200 motion-safe:ease-out',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <Container>
          <nav aria-label={ui.mainNavLabel[lang]}>
            <ul>
              {navItems.map((item) => {
                const state = getNavState(pathname, item.path)
                return (
                  <li key={item.key} className="border-b border-border-subtle">
                    <Link
                      to={localizePath(lang, item.path)}
                      aria-current={state === 'current' ? 'page' : undefined}
                      onClick={closeAndFocusToggle}
                      className={cx(
                        'flex min-h-14 items-center text-lg text-navy',
                        state ? 'font-semibold underline decoration-accent decoration-2 underline-offset-8' : 'hover:underline underline-offset-8',
                      )}
                    >
                      {item.label[lang]}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="py-4">
            <ButtonLink
              to={localizePath(lang, pagePaths.contact)}
              variant="secondary"
              onClick={closeAndFocusToggle}
              className="w-full"
            >
              {ui.requestQuote[lang]}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </div>
  )
}
