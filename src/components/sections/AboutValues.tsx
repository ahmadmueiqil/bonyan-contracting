import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface AboutValuesProps {
  eyebrow: string
  title: string
  values: { title: string; description: string }[]
}

/**
 * Values (DESIGN_DIRECTION §3.2): stone section, four values in a 2×2 grid separated by
 * hairlines (not boxed). Each value: numeral in accent-strong, H3, one short line.
 */
export function AboutValues({ eyebrow, title, values }: AboutValuesProps) {
  return (
    <section aria-labelledby="about-values" className="bg-stone py-16 md:py-24">
      <Container>
        <SectionHeading id="about-values" eyebrow={eyebrow} title={title} />
        <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
          {values.map((value, index) => (
            <li key={value.title} className="border-t border-border-subtle py-8">
              <span className="block text-h2 leading-none font-semibold text-accent-strong tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-h3 font-semibold">{value.title}</h3>
              <p className="mt-2 max-w-[48ch] text-ink-muted">{value.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
