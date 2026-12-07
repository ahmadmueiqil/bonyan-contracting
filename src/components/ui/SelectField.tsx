import type { SelectHTMLAttributes } from 'react'
import { cx } from '@/lib/cx'
import { fieldControlClasses, fieldLabelClasses } from './fieldStyles'
import { Icon } from './Icon'

export interface SelectOption {
  value: string
  label: string
}

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className'> {
  id: string
  label: string
  options: SelectOption[]
  /** Optional first, empty-valued option (e.g. "Choose…"). */
  placeholder?: string
  className?: string
}

/** Labelled native <select>, restyled with a chevron at the inline end (mirrors with direction). */
export function SelectField({ id, label, options, placeholder, className, ...rest }: SelectFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelClasses}>
        {label}
      </label>
      <div className="relative">
        <select id={id} className={cx(fieldControlClasses, 'appearance-none py-2 pe-11')} {...rest}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-navy"
        />
      </div>
    </div>
  )
}
