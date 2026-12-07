import type { TextareaHTMLAttributes } from 'react'
import { cx } from '@/lib/cx'
import { fieldControlClasses, fieldLabelClasses } from './fieldStyles'

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> {
  id: string
  label: string
  className?: string
}

/** Labelled multi-line field, at least 6 rows (DESIGN_DIRECTION §2.7). */
export function TextAreaField({ id, label, rows = 6, className, ...rest }: TextAreaFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelClasses}>
        {label}
      </label>
      <textarea id={id} rows={Math.max(rows, 6)} className={cx(fieldControlClasses, 'py-3')} {...rest} />
    </div>
  )
}
