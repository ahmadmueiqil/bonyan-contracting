import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './buttonStyles'
import { Icon } from './Icon'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  /** Adds a trailing arrow (mirrors in RTL). */
  arrow?: boolean
  className?: string
  onClick?: () => void
}

/** A link styled as a button (client-side navigation). */
export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonClasses(variant, size, 'link', className)} onClick={onClick}>
      {children}
      {arrow && <Icon name="arrow-forward" className="size-5" />}
    </Link>
  )
}
