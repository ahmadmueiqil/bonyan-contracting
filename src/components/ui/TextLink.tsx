import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '@/lib/cx'
import { Icon } from './Icon'

interface TextLinkProps {
  to: string
  children: ReactNode
  /** `light` (default): navy text. `dark`: white text, for navy surfaces. */
  tone?: 'light' | 'dark'
  className?: string
}

/** Inline "view all" / "read more" link: navy, underline on hover, trailing arrow (DESIGN_DIRECTION §2.5). */
export function TextLink({ to, children, tone = 'light', className }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={cx(
        'inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline',
        tone === 'dark' ? 'text-white' : 'text-navy',
        className,
      )}
    >
      {children}
      <Icon name="arrow-forward" className="size-5" />
    </Link>
  )
}
