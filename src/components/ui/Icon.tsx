import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'

/*
 * Inline SVG icon set (DESIGN_DIRECTION §2.4): one line style, 24px grid, 1.5px stroke,
 * round caps and joins, `currentColor`. Always decorative (aria-hidden); the accessible name
 * belongs to the surrounding control or text.
 */
const paths = {
  'arrow-forward': <path d="M5 12h14M13 6l6 6-6 6" />,
  'chevron-forward': <path d="M9 6l6 6-6 6" />,
  'chevron-down': <path d="M6 9l6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2" />
      <path d="M9 3h6v3H9zM8.5 11h7M8.5 15h5" />
    </>
  ),
  level: (
    <>
      <rect x="2.5" y="8.5" width="19" height="7" rx="1.5" />
      <path d="M9.5 8.5v7M14.5 8.5v7" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  chat: <path d="M4 5h16v11H9.5L4 20zM8 9.5h8M8 12.5h5" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

/** Icons that point "forward" in reading order; they mirror in RTL. */
const directional: ReadonlySet<IconName> = new Set<IconName>(['arrow-forward', 'chevron-forward'])

interface IconProps {
  name: IconName
  /** Size and color utilities; defaults to 24px. */
  className?: string
}

export function Icon({ name, className = 'size-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cx('shrink-0', directional.has(name) && 'rtl:-scale-x-100', className)}
    >
      {paths[name]}
    </svg>
  )
}
