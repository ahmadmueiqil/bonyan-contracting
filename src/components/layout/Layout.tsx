import { Suspense, useEffect } from 'react'
import { Outlet } from 'react-router'
import { getDirection } from '@/lib/i18n'
import type { Language } from '@/types'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

interface LayoutProps {
  lang: Language
}

/** Page shell for one language: skip link, sticky header, main content, footer. */
export function Layout({ lang }: LayoutProps) {
  // The prerendered HTML already carries lang/dir; keep them in sync on client-side switches.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = getDirection(lang)
  }, [lang])

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink lang={lang} />
      <Header lang={lang} />
      {/* tabIndex lets the skip link move focus here; main itself is not interactive. */}
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer lang={lang} />
    </div>
  )
}
