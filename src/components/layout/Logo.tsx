import { cx } from '@/lib/cx'

interface LogoProps {
  className?: string
}

/**
 * Wordmark lockup (DESIGN_DIRECTION §4.1): Arabic "بنيان" (Cairo 700, navy) over
 * "BONYAN CONTRACTING" (Inter 600, tracked), with one short accent bar as the only mark.
 * Centered, so it reads the same in RTL and LTR. Decorative: the parent link carries the name.
 *
 * `textLength` pins each line to its measured width in the webfont, so the lockup keeps its
 * proportions while a fallback font is shown. Arabic scales glyphs (never letter-spacing,
 * which would break joining); English adjusts spacing only.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 150 56" aria-hidden="true" focusable="false" className={cx('h-12 w-auto', className)}>
      <text
        x="75"
        y="25"
        textAnchor="middle"
        direction="rtl"
        fontFamily="Cairo, system-ui, sans-serif"
        fontWeight="700"
        fontSize="28"
        textLength="59"
        lengthAdjust="spacingAndGlyphs"
        className="fill-navy"
      >
        بنيان
      </text>
      <rect x="65" y="39" width="20" height="2.5" rx="1.25" className="fill-accent" />
      <text
        x="75"
        y="53"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="1.6"
        textLength="131"
        lengthAdjust="spacing"
        className="fill-navy"
      >
        BONYAN CONTRACTING
      </text>
    </svg>
  )
}
