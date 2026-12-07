import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'

interface ContainerProps {
  children: ReactNode
  className?: string
}

/** Content container: 1200px max width with responsive gutters (REQUIREMENTS §9). */
export function Container({ children, className }: ContainerProps) {
  return <div className={cx('mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8', className)}>{children}</div>
}
