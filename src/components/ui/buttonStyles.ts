import { cx } from '@/lib/cx'

/** Button variants (DESIGN_DIRECTION §2.5). */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'on-dark'

/** `md` = 44px minimum height; `lg` = 48px for hero and band CTAs. */
export type ButtonSize = 'md' | 'lg'

const base =
  // Only transform/filter/background animate: focus outlines must appear instantly (DESIGN_DIRECTION §7).
  'inline-flex items-center justify-center gap-2 rounded-md border px-6 py-2 text-center font-semibold leading-tight motion-safe:transition-[transform,filter,background-color] motion-safe:duration-150 motion-safe:ease-out'

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-11',
  lg: 'min-h-12',
}

const variants: Record<ButtonVariant, string> = {
  primary: 'border-accent bg-accent text-navy',
  secondary: 'border-navy bg-navy text-white',
  outline: 'border-navy bg-transparent text-navy',
  'on-dark': 'border-white bg-transparent text-white',
}

// Hover: slight darkening (kept under reduced motion) and a 1px lift (motion-safe only).
const linkHover: Record<ButtonVariant, string> = {
  primary: 'hover:brightness-95 motion-safe:hover:-translate-y-px',
  secondary: 'hover:brightness-95 motion-safe:hover:-translate-y-px',
  outline: 'hover:bg-navy/5 motion-safe:hover:-translate-y-px',
  'on-dark': 'hover:bg-white/10 motion-safe:hover:-translate-y-px',
}

// Native buttons: hover only while enabled; disabled look per DESIGN_DIRECTION §2.5.
const buttonHover: Record<ButtonVariant, string> = {
  primary: 'enabled:hover:brightness-95 motion-safe:enabled:hover:-translate-y-px',
  secondary: 'enabled:hover:brightness-95 motion-safe:enabled:hover:-translate-y-px',
  outline: 'enabled:hover:bg-navy/5 motion-safe:enabled:hover:-translate-y-px',
  'on-dark': 'enabled:hover:bg-white/10 motion-safe:enabled:hover:-translate-y-px',
}

const disabled =
  'disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-stone disabled:text-ink-muted'

export function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  element: 'link' | 'button',
  className?: string,
): string {
  return cx(
    base,
    sizes[size],
    variants[variant],
    element === 'link' ? linkHover[variant] : cx(buttonHover[variant], disabled),
    className,
  )
}
