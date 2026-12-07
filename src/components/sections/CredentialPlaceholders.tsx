import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface CredentialPlaceholdersProps {
  eyebrow: string
  title: string
  lead: string
  /** Neutral heading per box (e.g. "Trade License"). */
  items: string[]
  /** The placeholder line shown in every box (REQUIREMENTS §2). */
  placeholder: string
}

/**
 * Credentials, sample (DESIGN_DIRECTION §3.2): stone section with a row of four placeholder boxes
 * with dashed border-strong borders, an icon, a neutral heading and the sample placeholder line.
 * The dashed style signals that these are placeholders; no numbers, badges or marks.
 */
export function CredentialPlaceholders({ eyebrow, title, lead, items, placeholder }: CredentialPlaceholdersProps) {
  return (
    <section aria-labelledby="about-credentials" className="bg-stone py-16 md:py-24">
      <Container>
        <SectionHeading id="about-credentials" eyebrow={eyebrow} title={title} lead={lead} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item} className="flex flex-col gap-3 rounded-xl border border-dashed border-border-strong p-6">
              <Icon name="clipboard" className="size-6 text-navy" />
              <h3 className="text-h4 font-semibold">{item}</h3>
              <p className="text-small text-ink-muted">{placeholder}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
