import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'

interface SampleTestimonialsProps {
  eyebrow: string
  title: string
  /** Visible label on every quote, e.g. "Sample testimonial". */
  sampleLabel: string
  /** Exactly three quotes: the first is the large pull-quote. */
  quotes: [string, string, string]
}

const card = 'flex flex-col gap-4 rounded-xl border border-border-subtle bg-stone p-6 lg:p-8'

/**
 * Sample testimonials (DESIGN_DIRECTION §3.1): one large pull-quote (7/12) with two smaller
 * quotes stacked beside it (5/12); on tablet the two sit side by side below; stacked on mobile.
 * Every quote carries the sample label. No names, stars, ratings or photos.
 */
export function SampleTestimonials({ eyebrow, title, sampleLabel, quotes }: SampleTestimonialsProps) {
  const [main, ...others] = quotes
  return (
    <section aria-labelledby="home-testimonials" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading id="home-testimonials" eyebrow={eyebrow} title={title} />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <figure className={`${card} justify-between lg:col-span-7`}>
            <blockquote className="text-h3 font-semibold text-navy">
              <p>{main}</p>
            </blockquote>
            <figcaption>
              <Tag>{sampleLabel}</Tag>
            </figcaption>
          </figure>
          <div className="grid gap-6 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {others.map((text) => (
              <figure key={text} className={card}>
                <blockquote className="text-ink">
                  <p>{text}</p>
                </blockquote>
                <figcaption>
                  <Tag>{sampleLabel}</Tag>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
