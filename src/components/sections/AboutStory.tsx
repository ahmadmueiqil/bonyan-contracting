import { Container } from '@/components/ui/Container'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { ImageAsset } from '@/types'

interface AboutStoryProps {
  image: { image: ImageAsset | undefined; alt: string }
  eyebrow: string
  title: string
  paragraphs: readonly string[]
  /** The vision: one pull sentence at H3 size, with a small label above it. */
  vision: { label: string; text: string }
}

/**
 * About opening (DESIGN_DIRECTION §3.2): wide image (16:9, full container width, 12px radius)
 * directly below the page header, then the story on white in two columns: a sticky eyebrow and
 * H2 at the start (4/12), paragraphs and the vision pull sentence at the end (8/12).
 */
export function AboutStory({ image, eyebrow, title, paragraphs, vision }: AboutStoryProps) {
  return (
    <section aria-labelledby="about-story" className="bg-white pt-10 pb-16 md:pt-12 md:pb-24">
      <Container>
        <ResponsiveImage
          image={image.image}
          alt={image.alt}
          sizes="(min-width: 1200px) 1136px, 100vw"
          aspect="16/9"
          className="rounded-xl"
        />
        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <SectionHeading
            id="about-story"
            eyebrow={eyebrow}
            title={title}
            className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
          />
          <div className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-5">
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-10 border-t border-border-subtle pt-8">
              <p className="text-small font-semibold text-accent-strong [&:lang(en)]:uppercase [&:lang(en)]:tracking-[0.08em]">
                {vision.label}
              </p>
              <p className="mt-3 max-w-[40ch] text-h3 font-semibold text-navy">{vision.text}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
