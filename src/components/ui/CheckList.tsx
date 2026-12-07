import { cx } from '@/lib/cx'
import { Icon } from './Icon'

interface CheckListProps {
  items: readonly string[]
  /** `plain`: compact list. `ruled`: hairline-separated rows (two columns from `md`). */
  variant?: 'plain' | 'ruled'
  className?: string
}

/** List of items, each with a check icon (DESIGN_DIRECTION §3.3, §3.4). */
export function CheckList({ items, variant = 'plain', className }: CheckListProps) {
  const ruled = variant === 'ruled'
  return (
    <ul className={cx(ruled ? 'grid border-t border-border-subtle md:grid-cols-2 md:gap-x-12' : 'space-y-3', className)}>
      {items.map((item) => (
        <li key={item} className={cx('flex items-start gap-3', ruled && 'border-b border-border-subtle py-4')}>
          <Icon name="check" className="mt-0.5 size-5 text-accent-strong" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
