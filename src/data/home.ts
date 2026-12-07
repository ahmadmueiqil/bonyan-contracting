import type { ImageRef, Localized, ProjectSlug, TrustItem } from '@/types'

/*
 * Home page copy (M2). Hero, trust strip, process, testimonial and CTA-band texts are the
 * owner-approved drafts. Section eyebrows/titles/leads and the second button labels were drafted
 * in M2 and are pending owner review.
 */

export const homeHero: {
  headline: Localized
  description: Localized
  secondaryCta: Localized
  image: ImageRef
} = {
  headline: { ar: 'نبني بثقة، ونصنع قيمة تدوم.', en: 'Built with Confidence. Made to Last.' },
  description: {
    ar: 'من التخطيط إلى التنفيذ، نقدم حلولًا متكاملة في أعمال البناء والتشطيب، مع اهتمام بالتفاصيل وجودة العمل في كل مرحلة.',
    en: 'From planning to execution, we provide integrated construction and finishing solutions with attention to detail and quality at every stage.',
  },
  secondaryCta: { ar: 'تصفح مشاريعنا', en: 'View Our Projects' },
  image: {
    name: 'hero',
    alt: {
      ar: 'فيلا حديثة من طابقين بواجهة حجرية وحديقة منسقة وأشجار زيتون في ضوء الغروب',
      en: 'Modern two-storey limestone villa with a landscaped garden and olive trees at golden hour',
    },
  },
}

/** Process promises, not credentials or statistics (REQUIREMENTS §2). */
export const trustItems: readonly TrustItem[] = [
  { key: 'detail', label: { ar: 'اهتمام بالتفاصيل', en: 'Attention to Detail' } },
  { key: 'planning', label: { ar: 'تخطيط واضح', en: 'Clear Planning' } },
  { key: 'quality', label: { ar: 'جودة في التنفيذ', en: 'Quality Execution' } },
  { key: 'communication', label: { ar: 'تواصل مستمر', en: 'Consistent Communication' } },
]

interface SectionText {
  eyebrow: Localized
  title: Localized
  lead?: Localized
  /** Label of the section's "view all" link, if any. */
  link?: Localized
}

export const homeSections: Record<'services' | 'projects' | 'process' | 'testimonials', SectionText> = {
  services: {
    eyebrow: { ar: 'خدماتنا', en: 'Our Services' },
    title: { ar: 'ما نقدمه', en: 'What We Do' },
    lead: {
      ar: 'أربع خدمات سكنية تغطي مراحل المشروع، من البناء والتشطيب إلى الترميم والإشراف الهندسي.',
      en: 'Four residential services covering every stage of a project, from construction and finishing to renovation and engineering supervision.',
    },
    link: { ar: 'جميع الخدمات', en: 'All services' },
  },
  projects: {
    eyebrow: { ar: 'نماذج أعمال', en: 'Sample Work' },
    title: { ar: 'مشاريع مختارة', en: 'Featured Projects' },
    link: { ar: 'جميع المشاريع', en: 'All projects' },
  },
  process: {
    eyebrow: { ar: 'طريقة عملنا', en: 'How We Work' },
    title: { ar: 'خطوات واضحة من البداية', en: 'A Clear Process from the Start' },
  },
  testimonials: {
    eyebrow: { ar: 'نماذج آراء', en: 'Sample Testimonials' },
    title: { ar: 'تجربة العمل معنا', en: 'What Working with Us Is Like' },
  },
}

/** The three projects featured on Home, in display order (first = large tile). */
export const featuredProjectSlugs: readonly [ProjectSlug, ProjectSlug, ProjectSlug] = [
  'project-1',
  'project-3',
  'project-4',
]

export const homeCta: {
  title: Localized
  lead: Localized
  secondaryCta: Localized
  /** Decorative background under the navy scrim (empty alt). */
  image: ImageRef['name']
} = {
  title: { ar: 'عندك مشروع جديد؟ خلينا نبدأ التخطيط معًا.', en: "Planning a New Project? Let's Get Started." },
  lead: {
    ar: 'تواصل معنا لمناقشة احتياجات مشروعك والتعرف على الخطوات المناسبة للبدء.',
    en: 'Get in touch to discuss your project requirements and explore the right next steps.',
  },
  secondaryCta: { ar: 'تعرّف على خدماتنا', en: 'Explore Our Services' },
  image: 'cta-bg',
}
