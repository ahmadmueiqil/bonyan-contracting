import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/**
 * After a client-side route change (not on first load), scrolls to the top and moves focus to
 * the page <h1> (REQUIREMENTS §12). Language switches count as route changes.
 */
export function useRouteFocus(): void {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname

    window.scrollTo(0, 0)
    const heading = document.querySelector<HTMLElement>('main h1')
    if (heading) {
      heading.setAttribute('tabindex', '-1')
      heading.focus({ preventScroll: true })
    }
  }, [pathname])
}
