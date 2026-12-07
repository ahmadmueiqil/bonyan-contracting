import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface ProcessStepsProps {
  eyebrow: string
  title: string
  steps: { title: string; description: string }[]
}

/**
 * "How we work" (DESIGN_DIRECTION §3.1, §6): numbered steps connected by a 1px hairline.
 * Horizontal sequence on desktop, two columns on tablet, vertical timeline with the hairline
 * spine at the reading start on mobile. Large numerals in accent-strong, weight 600.
 */
export function ProcessSteps({ eyebrow, title, steps }: ProcessStepsProps) {
  return (
    <section aria-labelledby="home-process" className="bg-stone py-16 md:py-24">
      <Container>
        <SectionHeading id="home-process" eyebrow={eyebrow} title={title} />
        <ol className="mt-12 grid md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-5 lg:gap-x-0">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-s border-border-subtle ps-6 pb-10 last:pb-0 md:border-s-0 md:border-t md:ps-0 md:pt-6 md:pb-0 lg:pe-6"
            >
              <span className="block text-display leading-none font-semibold text-accent-strong tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-h3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-ink-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
