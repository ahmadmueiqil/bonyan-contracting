import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface ServiceStepsProps {
  title: string
  steps: readonly { title: string; description: string }[]
}

/**
 * "How we deliver this service" (DESIGN_DIRECTION §3.4): vertical numbered timeline at every
 * width, hairline spine at the reading start, large numerals in accent-strong.
 */
export function ServiceSteps({ title, steps }: ServiceStepsProps) {
  return (
    <section aria-labelledby="service-steps" className="bg-white py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <SectionHeading id="service-steps" title={title} className="lg:col-span-5" />
        <ol className="border-s border-border-subtle lg:col-span-7">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-6 ps-6 pb-10 last:pb-0 md:ps-10">
              <span className="shrink-0 text-display leading-none font-semibold text-accent-strong tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="pt-1">
                <h3 className="text-h3 font-semibold">{step.title}</h3>
                <p className="mt-2 text-ink-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
