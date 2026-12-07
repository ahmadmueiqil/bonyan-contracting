import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'

interface TeamGridProps {
  eyebrow: string
  title: string
  lead: string
  /** Visible label on every tile, e.g. "Sample". */
  sampleLabel: string
  members: { name: string; role: string; initials: string }[]
}

/**
 * Sample leadership team (DESIGN_DIRECTION §3.2): white section, tiles with no portraits. Each
 * tile is a square stone block with large navy initials (Display scale, weight 600), then name,
 * role and a visible "Sample" tag. The initials repeat the name, so they are hidden from
 * assistive technology.
 */
export function TeamGrid({ eyebrow, title, lead, sampleLabel, members }: TeamGridProps) {
  return (
    <section aria-labelledby="about-team" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading id="about-team" eyebrow={eyebrow} title={title} lead={lead} />
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {members.map((member) => (
            // Single column below md: capped width so the square block stays a sensible size.
            <li key={member.name} className="max-w-sm md:max-w-none">
              <div
                aria-hidden="true"
                className="flex aspect-square items-center justify-center rounded-xl border border-border-subtle bg-stone"
              >
                <span className="text-display leading-none font-semibold text-navy">{member.initials}</span>
              </div>
              <h3 className="mt-5 text-h3 font-semibold">{member.name}</h3>
              <p className="mt-1 text-ink-muted">{member.role}</p>
              <Tag className="mt-3">{sampleLabel}</Tag>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
