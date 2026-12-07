import { Container } from '@/components/ui/Container'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import type { ImageAsset } from '@/types'

interface ProjectStoryProps {
  cover: { image: ImageAsset | undefined; alt: string }
  summary: { title: string; text: string }
  /** Challenge, Solution, Result: text only. */
  blocks: { title: string; text: string }[]
}

/**
 * Project detail cover and narrative (DESIGN_DIRECTION §3.6): cover image (16:9, 4:3 on mobile)
 * at full container width, then two columns on white: a sticky small "Project summary" at the
 * start and the three H3 blocks at the end.
 */
export function ProjectStory({ cover, summary, blocks }: ProjectStoryProps) {
  return (
    <section aria-labelledby="project-summary" className="bg-white pt-10 pb-16 md:pt-12 md:pb-24">
      <Container>
        <ResponsiveImage
          image={cover.image}
          alt={cover.alt}
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="aspect-[4/3] rounded-xl md:aspect-video"
        />
        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 id="project-summary" className="text-small font-semibold text-navy">
              {summary.title}
            </h2>
            <p className="mt-3 text-ink-muted">{summary.text}</p>
          </div>
          <div className="space-y-10 lg:col-span-7 lg:col-start-6">
            {blocks.map((block) => (
              <div key={block.title}>
                <h3 className="text-h3 font-semibold">{block.title}</h3>
                <p className="mt-3 max-w-[65ch]">{block.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
