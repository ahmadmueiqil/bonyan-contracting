import { cx } from '@/lib/cx'
import { Icon } from './Icon'

interface DisclosureListProps {
  items: readonly { question: string; answer: string }[]
  /** Heading level of each question inside its `<summary>`. */
  headingLevel?: 'h3' | 'h4'
  className?: string
}

/**
 * Question/answer rows as native `<details>` (REQUIREMENTS §12, DESIGN_DIRECTION §3.7), separated
 * by hairlines. The plus icon turns into a minus (200ms, motion-safe); the content opens instantly.
 */
export function DisclosureList({ items, headingLevel = 'h3', className }: DisclosureListProps) {
  const Heading = headingLevel
  return (
    <div className={cx('border-t border-border-subtle', className)}>
      {items.map((item) => (
        <details key={item.question} className="group border-b border-border-subtle">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <Heading className="text-lg font-semibold">{item.question}</Heading>
            <span className="relative size-6 shrink-0 text-navy">
              <Icon name="minus" className="absolute inset-0 size-6" />
              <Icon
                name="plus"
                className="absolute inset-0 size-6 group-open:rotate-90 group-open:opacity-0 motion-safe:transition-[transform,opacity] motion-safe:duration-200 motion-safe:ease-out"
              />
            </span>
          </summary>
          <p className="max-w-[65ch] pb-6">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
