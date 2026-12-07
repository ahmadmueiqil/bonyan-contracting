import type { Testimonial } from '@/types'

/**
 * Sample testimonials: fictional, always shown with the "Sample testimonial" label, no names or
 * photos (REQUIREMENTS §2). The first is the owner-provided sample; the other two were drafted in
 * M2 (owner-approved approach) and are pending wording review.
 */
export const testimonials: readonly Testimonial[] = [
  {
    quote: {
      ar: 'كان التواصل واضحًا، وكانت مراحل العمل منظمة بطريقة ساعدتنا على فهم سير المشروع.',
      en: "Communication was clear, and the work phases were organized in a way that helped us understand the project's progress.",
    },
  },
  {
    quote: {
      ar: 'التزم الفريق بما اتُّفق عليه في كل مرحلة، وبقي موقع العمل مرتبًا طوال فترة التنفيذ.',
      en: 'The team kept to what was agreed at each stage, and the site stayed tidy throughout the work.',
    },
  },
  {
    quote: {
      ar: 'أجاب الفريق عن أسئلتنا بوضوح، وساعدنا على اتخاذ القرارات في الوقت المناسب.',
      en: 'The team answered our questions clearly and helped us make decisions at the right time.',
    },
  },
]
