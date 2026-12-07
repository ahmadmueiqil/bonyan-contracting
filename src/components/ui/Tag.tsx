import { cx } from '@/lib/cx'

interface TagProps {
  children: string
  className?: string
}

/** Small neutral label, e.g. "Sample" (DESIGN_DIRECTION §4.8). Always visible. */
export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border border-border-subtle bg-white px-3 py-0.5 text-small text-ink-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}
