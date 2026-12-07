import { cx } from '@/lib/cx'
import { Icon } from './Icon'

interface FilterChipsProps<T extends string> {
  /** Accessible name of the group. */
  label: string
  /** `null` value = the "all" option. */
  options: readonly { value: T | null; label: string }[]
  selected: T | null
  onSelect: (value: T | null) => void
  className?: string
}

/**
 * Toggle-button filter row (REQUIREMENTS §12, DESIGN_DIRECTION §3.5): 44px pills with
 * `aria-pressed`. Idle: outline. Selected: navy fill, white text and a check icon (not colour
 * alone). Scrolls horizontally on narrow screens instead of wrapping.
 */
export function FilterChips<T extends string>({ label, options, selected, onSelect, className }: FilterChipsProps<T>) {
  return (
    <div role="group" aria-label={label} className={cx('-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0', className)}>
      <div className="flex w-max gap-2 py-1">
        {options.map((option) => {
          const pressed = option.value === selected
          return (
            <button
              key={option.value ?? 'all'}
              type="button"
              aria-pressed={pressed}
              onClick={() => onSelect(option.value)}
              className={cx(
                'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-5 whitespace-nowrap',
                pressed
                  ? 'border-navy bg-navy font-semibold text-white'
                  : 'border-border-strong bg-white text-navy hover:bg-navy/5',
              )}
            >
              {pressed && <Icon name="check" className="size-4" />}
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
