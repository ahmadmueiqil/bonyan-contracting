import { cx } from '@/lib/cx'

interface SectionHeadingProps {
  title: string
  eyebrow?: string
  lead?: string
  /** `h1` for page headers, `h2` (default) for sections. */
  level?: 'h1' | 'h2'
  /** Start-aligned everywhere; centered only on 404 and CTA bands (DESIGN_DIRECTION §4.4). */
  align?: 'start' | 'center'
  /** `dark` for navy surfaces: white heading, accent eyebrow, 80% white lead (DESIGN_DIRECTION §2.1). */
  tone?: 'light' | 'dark'
  /** Id of the heading, for `aria-labelledby` on the section. */
  id?: string
  className?: string
}

/** The one section heading pattern: eyebrow, heading, optional lead. */
export function SectionHeading({
  title,
  eyebrow,
  lead,
  level = 'h2',
  align = 'start',
  tone = 'light',
  id,
  className,
}: SectionHeadingProps) {
  const Heading = level
  const dark = tone === 'dark'
  return (
    <div className={cx(align === 'center' ? 'mx-auto text-center' : 'text-start', className)}>
      {eyebrow && (
        // English eyebrows are uppercase and tracked; Arabic is never uppercased or tracked.
        <p
          className={cx(
            'mb-3 text-small font-semibold [&:lang(en)]:uppercase [&:lang(en)]:tracking-[0.08em]',
            dark ? 'text-accent' : 'text-accent-strong',
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading id={id} className={cx('font-bold', level === 'h1' ? 'text-h1' : 'text-h2', dark && 'text-white')}>
        {title}
      </Heading>
      {lead && (
        <p
          className={cx(
            'mt-4 max-w-[60ch] text-lead',
            dark ? 'text-white/85' : 'text-ink-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
