import type { InputHTMLAttributes } from 'react'
import { cx } from '@/lib/cx'
import { fieldControlClasses, fieldLabelClasses } from './fieldStyles'

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  id: string
  /** Visible label, always rendered above the field. */
  label: string
  className?: string
}

/** Labelled single-line input. Use `dir="ltr"` for phone/email values. */
export function TextField({ id, label, type = 'text', className, ...rest }: TextFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelClasses}>
        {label}
      </label>
      <input id={id} type={type} className={cx(fieldControlClasses, 'py-2')} {...rest} />
    </div>
  )
}
