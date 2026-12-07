import { ui } from '@/data/ui'
import type { Language } from '@/types'

interface SkipLinkProps {
  lang: Language
}

/** First focusable element: jumps to <main id="main"> (REQUIREMENTS §12). Visible on focus. */
export function SkipLink({ lang }: SkipLinkProps) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy focus:shadow-md focus:shadow-navy/10"
    >
      {ui.skipToContent[lang]}
    </a>
  )
}
