import { Container } from '@/components/ui/Container'
import { Icon, type IconName } from '@/components/ui/Icon'
import type { TrustKey } from '@/types'

const icons: Record<TrustKey, IconName> = {
  detail: 'search',
  planning: 'clipboard',
  quality: 'level',
  communication: 'chat',
}

interface TrustStripProps {
  items: { key: TrustKey; label: string }[]
}

/**
 * Four short process promises with icons, between hairlines (DESIGN_DIRECTION §3.1).
 * No numbers, statistics or badges. 4 in a row on desktop, 2×2 below (icons above text on mobile).
 */
export function TrustStrip({ items }: TrustStripProps) {
  return (
    <div className="border-y border-border-subtle bg-white">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 lg:grid-cols-4 lg:py-10">
          {items.map((item) => (
            <li key={item.key} className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Icon name={icons[item.key]} className="size-7 text-accent" />
              <span className="font-semibold text-navy">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
