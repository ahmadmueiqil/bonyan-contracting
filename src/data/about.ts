import type { CompanyValue, ImageRef, Localized } from '@/types'

/*
 * About page copy (M5, DESIGN_DIRECTION §3.2). Drafted in M5, pending owner review.
 * Fictional and descriptive only: no founding year, project counts, clients, awards,
 * certifications or claimed credentials (REQUIREMENTS §2). Team data lives in `team.ts`.
 */

export const aboutPage = {
  lead: {
    ar: 'قصة بنيان للمقاولات، والقيم التي توجّه عملها، والفريق الذي يقف خلفه.',
    en: 'The story behind Bonyan Contracting, the values that guide it, and the team behind the work.',
  },
  ctaLine: {
    ar: 'هل لديك مشروع سكني قيد التخطيط؟ لنتحدث عنه.',
    en: "Have a home project in mind? Let's talk about it.",
  },
} satisfies Record<string, Localized>

/** Wide image directly below the page header (16:9). */
export const aboutImage: ImageRef = {
  name: 'about',
  alt: {
    ar: 'منزل حجري قيد الإنشاء بمدخل مقوّس وسقالات وشجرة زيتون في ضوء ذهبي',
    en: 'Stone house under construction with an arched entrance, scaffolding and an olive tree in golden light',
  },
}

export const aboutStory: {
  eyebrow: Localized
  title: Localized
  paragraphs: readonly Localized[]
  /** The vision, shown as a pull sentence at H3 size inside the Story section. */
  visionLabel: Localized
  vision: Localized
} = {
  eyebrow: { ar: 'قصتنا', en: 'Our Story' },
  title: { ar: 'مقاولات سكنية تُعنى بالتفاصيل', en: 'Residential contracting with attention to detail' },
  paragraphs: [
    {
      ar: 'بنيان للمقاولات شركة افتراضية أُنشئت لهذا الموقع التجريبي، وتمثّل نموذجًا لشركة مقاولات سكنية في الأردن تعمل على الفلل والمنازل العائلية، من البناء الجديد إلى التشطيب والترميم والإشراف الهندسي.',
      en: 'Bonyan Contracting is a fictional company created for this demo website. It represents a residential contractor in Jordan working on villas and family homes, from new construction to finishing, renovation and engineering supervision.',
    },
    {
      ar: 'نبدأ كل مشروع بالاستماع إلى احتياجات العائلة وفهم طبيعة الموقع، ثم نحوّل ذلك إلى خطة واضحة ونطاق عمل مكتوب قبل أن تبدأ أعمال التنفيذ.',
      en: "Every project starts with listening to the family's needs and understanding the site. We then turn that into a clear plan and a written scope of work before construction begins.",
    },
    {
      ar: 'خلال التنفيذ نحرص على تواصل منتظم مع صاحب المشروع، ومتابعة هندسية في الموقع، وتسليم مرتّب يعكس ما اتُّفق عليه.',
      en: 'During construction we keep the owner informed with regular updates, provide engineering oversight on site, and aim for a tidy handover that reflects what was agreed.',
    },
  ],
  visionLabel: { ar: 'رؤيتنا', en: 'Our Vision' },
  vision: {
    ar: 'أن يكون كل منزل نبنيه مكانًا مريحًا ومتينًا تفخر به العائلة لسنوات.',
    en: 'For every home we build to be comfortable, well made, and a place its family is proud of for years.',
  },
}

export const aboutValues: { eyebrow: Localized; title: Localized; items: readonly CompanyValue[] } = {
  eyebrow: { ar: 'قيمنا', en: 'Our Values' },
  title: { ar: 'ما يوجّه عملنا', en: 'What guides our work' },
  items: [
    {
      title: { ar: 'الوضوح', en: 'Clarity' },
      description: {
        ar: 'نطاق عمل مكتوب وعرض سعر مفصّل قبل البدء، لتكون التوقعات واضحة من البداية.',
        en: 'A written scope and an itemised quote before work starts, so expectations are clear from the beginning.',
      },
    },
    {
      title: { ar: 'الدقة', en: 'Precision' },
      description: {
        ar: 'متابعة التفاصيل في كل مرحلة، من الأساسات إلى اللمسات الأخيرة.',
        en: 'Attention to detail at every stage, from the foundations to the final touches.',
      },
    },
    {
      title: { ar: 'الأمانة', en: 'Honesty' },
      description: {
        ar: 'نقول ما نستطيع تقديمه فعلًا، ونوضّح أي تغيير قبل تنفيذه.',
        en: 'We say what we can realistically deliver, and explain any change before it is made.',
      },
    },
    {
      title: { ar: 'الاحترام', en: 'Respect' },
      description: {
        ar: 'احترام وقت صاحب المشروع وجيرانه وموقع العمل نفسه.',
        en: "Respect for the owner's time, the neighbours and the site itself.",
      },
    },
  ],
}

export const aboutTeam: { eyebrow: Localized; title: Localized; lead: Localized } = {
  eyebrow: { ar: 'فريق العمل', en: 'Our Team' },
  title: { ar: 'فريق القيادة', en: 'Leadership team' },
  lead: {
    ar: 'أسماء وأدوار نموذجية توضّح هيكل الفريق. جميع الأشخاص المذكورين افتراضيون.',
    en: 'Sample names and roles that illustrate the team structure. All people shown are fictional.',
  },
}

/**
 * Credentials placeholders (REQUIREMENTS §2, DESIGN_DIRECTION §3.2): neutral headings, and every
 * box shows the exact required placeholder line. No numbers, badges or real credentials.
 */
export const aboutCredentials: {
  eyebrow: Localized
  title: Localized
  lead: Localized
  placeholder: Localized
  items: readonly Localized[]
} = {
  eyebrow: { ar: 'الاعتمادات', en: 'Credentials' },
  title: { ar: 'التراخيص والتسجيلات', en: 'Licenses and registrations' },
  lead: {
    ar: 'هذه مساحات نموذجية فقط. في موقع شركة حقيقية تُعرض هنا بيانات التراخيص الرسمية.',
    en: "These are sample placeholders only. On a real company's website, official license details would be shown here.",
  },
  // Exact wording required by REQUIREMENTS §2; Arabic equivalent for the Arabic page.
  placeholder: {
    ar: 'نموذج — ستظهر تفاصيل الترخيص هنا',
    en: 'Sample — license details would appear here',
  },
  items: [
    { ar: 'الرخصة التجارية', en: 'Trade License' },
    { ar: 'السجل التجاري', en: 'Commercial Registration' },
    { ar: 'تصنيف المقاول', en: 'Contractor Classification' },
    { ar: 'التغطية التأمينية', en: 'Insurance Coverage' },
  ],
}
