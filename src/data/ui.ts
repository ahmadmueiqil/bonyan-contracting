import type { ImageName, Localized, PageKey, ProjectType } from '@/types'

/**
 * Decorative background of every closing CTA band (DESIGN_DIRECTION §3.10, D9), under the navy
 * scrim with empty alt. Home keeps its own `homeCta.image` (same image).
 */
export const closingCtaImage: ImageName = 'cta-bg'

interface PageText {
  title: Localized
  description: Localized
}

/** Page titles and meta descriptions. Templates use `{name}` placeholders. */
export const pageText: Record<PageKey | 'serviceDetail' | 'projectDetail' | 'notFound', PageText> = {
  home: {
    title: { ar: 'مقاولات سكنية في الأردن', en: 'Residential contracting in Jordan' },
    description: {
      ar: 'بنيان للمقاولات شركة مقاولات سكنية افتراضية في الأردن: بناء الفلل والمنازل، التشطيبات، الترميم، والإشراف الهندسي. هذا موقع تجريبي.',
      en: 'Bonyan Contracting is a fictional residential contractor in Jordan: new villas and houses, finishing works, renovation and engineering supervision. This is a demo website.',
    },
  },
  about: {
    title: { ar: 'من نحن', en: 'About us' },
    description: {
      ar: 'تعرّف على قصة بنيان للمقاولات وقيمها وطريقة عملها. شركة افتراضية لأغراض العرض.',
      en: 'The story, values and way of working of Bonyan Contracting, a fictional company shown for demonstration.',
    },
  },
  services: {
    title: { ar: 'خدماتنا', en: 'Our services' },
    description: {
      ar: 'أربع خدمات سكنية: إنشاء المباني الجديدة، أعمال التشطيب والديكور الداخلي، الترميم والتجديد، والإشراف الهندسي.',
      en: 'Four residential services: new construction, finishing and interior works, renovation and restoration, and engineering supervision.',
    },
  },
  projects: {
    title: { ar: 'مشاريعنا', en: 'Our projects' },
    description: {
      ar: 'نماذج من مشاريع سكنية: بناء جديد وتشطيبات وترميم. جميع المشاريع افتراضية.',
      en: 'Sample residential projects: new builds, finishing works and renovations. All projects are fictional.',
    },
  },
  faq: {
    title: { ar: 'الأسئلة الشائعة', en: 'Frequently asked questions' },
    description: {
      ar: 'إجابات عن الأسئلة الشائعة حول مدة التنفيذ وعروض الأسعار ومراحل الدفع والضمان والتراخيص والزيارات الميدانية.',
      en: 'Answers to common questions about project duration, quotes, payment stages, warranty, permits and site visits.',
    },
  },
  contact: {
    title: { ar: 'تواصل معنا', en: 'Contact us' },
    description: {
      ar: 'اطلب عرض سعر من بنيان للمقاولات. نموذج تجريبي: الإرسال معطّل.',
      en: 'Request a quote from Bonyan Contracting. Demo form: sending is disabled.',
    },
  },
  serviceDetail: {
    title: { ar: '{name}', en: '{name}' },
    description: {
      ar: '{name}: ما تشمله الخدمة، وكيف ننفذها، وأسئلة شائعة حولها.',
      en: '{name}: what is included, how we deliver it, and common questions.',
    },
  },
  projectDetail: {
    title: { ar: '{name}', en: '{name}' },
    // {summary} is the project's one-line summary.
    description: {
      ar: '{summary} مشروع افتراضي للعرض: النطاق والتحدي والحل والنتيجة.',
      en: '{summary} A fictional sample project: scope, challenge, solution and result.',
    },
  },
  notFound: {
    title: { ar: 'الصفحة غير موجودة', en: 'Page not found' },
    description: {
      ar: 'الصفحة التي تبحث عنها غير موجودة.',
      en: 'The page you are looking for does not exist.',
    },
  },
}

/** Project type labels (tile tags on Home; filter chips in M4). */
export const projectTypeLabels: Record<ProjectType, Localized> = {
  'new-build': { ar: 'بناء جديد', en: 'New build' },
  finishing: { ar: 'تشطيب', en: 'Finishing' },
  renovation: { ar: 'ترميم', en: 'Renovation' },
}

/** Interface strings (skeleton; extended per milestone). */
export const ui = {
  skipToContent: { ar: 'تخطَّ إلى المحتوى الرئيسي', en: 'Skip to main content' },
  mainNavLabel: { ar: 'القائمة الرئيسية', en: 'Main navigation' },
  menuButton: { ar: 'القائمة', en: 'Menu' },
  requestQuote: { ar: 'اطلب عرض سعر', en: 'Request a quote' },
  homeLinkLabel: { ar: 'بنيان للمقاولات، الصفحة الرئيسية', en: 'Bonyan Contracting, home' },
  breadcrumbLabel: { ar: 'مسار التنقل', en: 'Breadcrumb' },
  backHome: { ar: 'العودة إلى الرئيسية', en: 'Back to home' },

  // Footer
  footerDescription: {
    ar: 'مقاولات سكنية في الأردن: بناء الفلل والمنازل، التشطيبات، الترميم، والإشراف الهندسي.',
    en: 'Residential contracting in Jordan: new villas and houses, finishing, renovation and engineering supervision.',
  },
  footerPagesHeading: { ar: 'الصفحات', en: 'Pages' },
  footerServicesHeading: { ar: 'الخدمات', en: 'Services' },
  footerContactHeading: { ar: 'التواصل', en: 'Contact' },
  phoneLabel: { ar: 'الهاتف', en: 'Phone' },
  emailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
  sampleContactNote: { ar: 'بيانات تواصل نموذجية', en: 'Sample contact details' },
  // Mandatory disclaimers: exact strings from REQUIREMENTS §2.
  demoDisclaimer: {
    ar: 'هذا موقع تجريبي لشركة افتراضية. أي تشابه مع شركة حقيقية غير مقصود.',
    en: 'This is a demo website for a fictional company. Any similarity to a real company is unintentional.',
  },
  imageDisclaimer: {
    ar: 'الصور المستخدمة مولّدة بالذكاء الاصطناعي لأغراض العرض.',
    en: 'Images are AI-generated concept imagery.',
  },
  copyright: { ar: '© بنيان للمقاولات (شركة افتراضية)', en: '© Bonyan Contracting (fictional)' },

  // Sample labels (REQUIREMENTS §2, DESIGN_DIRECTION §4.8)
  sampleTestimonial: { ar: 'نموذج رأي عميل', en: 'Sample Testimonial' },
  sampleLabel: { ar: 'نموذج', en: 'Sample' },

  // Contact form demo notices (REQUIREMENTS §6, DESIGN_DIRECTION §3.8): visible plain text.
  demoFormNotice: {
    ar: 'هذا نموذج تجريبي للعرض فقط. يمكنك الكتابة في الحقول، لكن الإرسال معطّل، ولا تُحفظ البيانات المدخلة ولا تُرسل.',
    en: 'This is a demo form for display only. You can type in the fields, but sending is disabled, and nothing you enter is saved or sent.',
  },
  demoFormHelper: { ar: 'للعرض فقط: الإرسال معطّل', en: 'Demo only: sending is disabled' },

  // M0 scaffold only: shown on placeholder pages until each page is built.
  pagePlaceholder: { ar: 'محتوى هذه الصفحة قيد الإعداد.', en: 'This page is being prepared.' },
} satisfies Record<string, Localized>
