import { ButtonLink } from '@/components/ui/ButtonLink'
import type { LinkTarget } from '@/types'

interface FaqAsideProps {
  title: string
  text: string
  action: LinkTarget
  className?: string
}

/**
 * FAQ aside (DESIGN_DIRECTION §3.7): stone panel (12px radius) with a heading (H2 styled at H3
 * size), one line and the primary action. It is the page's CTA; the FAQ page has no closing band.
 * Sticky beside the questions on `lg+`; below them on smaller screens.
 */
export function FaqAside({ title, text, action, className }: FaqAsideProps) {
  return (
    <aside
      aria-labelledby="faq-aside"
      className={`rounded-xl border border-border-subtle bg-stone p-6 lg:p-8 ${className ?? ''}`}
    >
      <h2 id="faq-aside" className="text-h3 font-semibold">
        {title}
      </h2>
      <p className="mt-3 text-ink-muted">{text}</p>
      <ButtonLink to={action.to} arrow className="mt-6 w-full">
        {action.label}
      </ButtonLink>
    </aside>
  )
}
