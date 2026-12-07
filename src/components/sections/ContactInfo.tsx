import { Icon, type IconName } from '@/components/ui/Icon'

interface ContactInfoProps {
  title: string
  /** Visible note that every detail here is a sample. */
  sampleNote: string
  /** Phone and email values are rendered left-to-right (`ltr: true`). */
  items: { icon: IconName; label: string; value: string; ltr?: boolean }[]
  locationCaption: string
  className?: string
}

/**
 * Contact info panel (DESIGN_DIRECTION §3.8): stone panel with sample address, phone, email and
 * working hours as plain text with icons (no `tel:`/`mailto:` links), then a static sample
 * location block (16:9, pin icon, caption). No embedded map.
 */
export function ContactInfo({ title, sampleNote, items, locationCaption, className }: ContactInfoProps) {
  return (
    <aside
      aria-labelledby="contact-info-title"
      className={`rounded-xl border border-border-subtle bg-stone p-6 lg:p-8 ${className ?? ''}`}
    >
      <h2 id="contact-info-title" className="text-h3 font-semibold">
        {title}
      </h2>
      <p className="mt-2 text-small text-ink-muted">{sampleNote}</p>
      <dl className="mt-6 space-y-5">
        {items.map((item) => (
          // A <dl> allows one <div> around each dt/dd pair. The icon sits inside the <dt> and is
          // placed in the row's start padding (20 px icon + 12 px gap), as in the earlier flex layout.
          <div key={item.label} className="relative ps-8">
            <dt className="text-small font-semibold text-navy">
              <Icon name={item.icon} className="absolute start-0 top-0.5 size-5 text-accent-strong" />
              {item.label}
            </dt>
            <dd className="mt-1">{item.ltr ? <span dir="ltr">{item.value}</span> : item.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex aspect-video flex-col items-center justify-center gap-3 rounded-xl border border-border-subtle bg-stone p-4 text-center">
        <Icon name="pin" className="size-8 text-navy" />
        <p className="text-small text-ink-muted">{locationCaption}</p>
      </div>
    </aside>
  )
}
