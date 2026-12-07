import type { FaqGroup, Localized } from '@/types'

/*
 * FAQ page content (M5, REQUIREMENTS §5, DESIGN_DIRECTION §3.7). Drafted in M5, pending owner
 * review. 9 questions in 3 groups covering duration, the quote process, payment stages,
 * warranty, permits and site visits. Answers are qualitative: no durations, percentages,
 * warranty periods, prices or legal claims. Service-specific questions live in `services.ts`.
 */

export const faqPage = {
  lead: {
    ar: 'إجابات عن الأسئلة الشائعة حول عروض الأسعار ومدة التنفيذ ومراحل الدفع والضمان والتراخيص وزيارات الموقع.',
    en: 'Answers to common questions about quotes, timelines, payment stages, warranty, permits and site visits.',
  },
  asideTitle: { ar: 'لديك أسئلة أخرى؟', en: 'Still have questions?' },
  asideText: {
    ar: 'أخبرنا عن مشروعك، وسنجيب عن أسئلتك بالتفصيل.',
    en: "Tell us about your project and we'll answer your questions in detail.",
  },
} satisfies Record<string, Localized>

export const faqGroups: readonly FaqGroup[] = [
  {
    title: { ar: 'عروض الأسعار والدفع', en: 'Quotes and payment' },
    items: [
      {
        question: { ar: 'كيف أطلب عرض سعر؟', en: 'How do I request a quote?' },
        answer: {
          ar: 'ابدأ بطلب عرض السعر في صفحة التواصل، مع وصف مختصر للمشروع وموقعه ونوع الأعمال المطلوبة. بعدها نناقش التفاصيل معك ونرتّب زيارة للموقع قبل إعداد عرض سعر مكتوب.',
          en: 'Start with the quote request on the Contact page: a short description of the project, its location and the type of work. We then discuss the details with you and arrange a site visit before preparing a written quote.',
        },
      },
      {
        question: { ar: 'ماذا يتضمن عرض السعر؟', en: 'What does the quote include?' },
        answer: {
          ar: 'يوضّح عرض السعر نطاق العمل بندًا بندًا، ومواصفات المواد الأساسية، وجدولًا زمنيًا تقديريًا، ومراحل الدفع. ما لم يرد في العرض لا يُنفَّذ إلا بعد اتفاق مكتوب.',
          en: 'The quote sets out the scope item by item, the main material specifications, an estimated schedule and the payment stages. Anything not listed is only carried out after a written agreement.',
        },
      },
      {
        question: { ar: 'كيف تُقسَّم الدفعات؟', en: 'How are payments structured?' },
        answer: {
          ar: 'تُقسَّم الدفعات على مراحل مرتبطة بإنجاز أعمال محددة، ويُتفق عليها في العقد قبل بدء العمل، حتى تعرف مسبقًا متى تُستحق كل دفعة ومقابل ماذا.',
          en: 'Payments are split into stages linked to completed parts of the work. They are agreed in the contract before work starts, so you know in advance when each payment is due and what it covers.',
        },
      },
    ],
  },
  {
    title: { ar: 'التخطيط والتراخيص', en: 'Planning and permits' },
    items: [
      {
        question: { ar: 'كم يستغرق تنفيذ المشروع؟', en: 'How long does a project take?' },
        answer: {
          ar: 'تعتمد المدة على حجم المشروع ونوعه، وعلى الموافقات المطلوبة واختيارات المواد. نوضّح جدولًا زمنيًا تقديريًا في عرض السعر، ونحدّثه معك إذا تغيّر نطاق العمل.',
          en: 'It depends on the size and type of the project, the approvals it needs and the materials chosen. The quote includes an estimated schedule, and we update it with you if the scope changes.',
        },
      },
      {
        question: { ar: 'هل يحتاج مشروعي إلى ترخيص بناء؟', en: 'Does my project need a building permit?' },
        answer: {
          ar: 'يحتاج البناء الجديد والأعمال الإنشائية عادةً إلى موافقات من الجهات المختصة، بينما تختلف أعمال التشطيب والترميم حسب طبيعتها. نساعدك في تحديد ما يلزم وتجهيز المستندات بالتنسيق مع المكتب الهندسي.',
          en: 'New construction and structural work usually need approval from the relevant authorities, while finishing and renovation work varies with its nature. We help you identify what is needed and prepare the documents together with the engineering office.',
        },
      },
      {
        question: { ar: 'هل تزورون الموقع قبل تقديم عرض السعر؟', en: 'Do you visit the site before giving a quote?' },
        answer: {
          ar: 'نعم. تساعدنا زيارة الموقع على فهم طبيعة الأرض أو المبنى القائم، وسهولة الوصول، والقياسات الفعلية، وهي جزء من إعداد عرض سعر دقيق.',
          en: 'Yes. A site visit helps us understand the plot or existing building, access and actual measurements, and it is part of preparing an accurate quote.',
        },
      },
    ],
  },
  {
    title: { ar: 'التنفيذ والتسليم', en: 'Construction and handover' },
    items: [
      {
        question: { ar: 'هل يمكننا زيارة الموقع أثناء التنفيذ؟', en: 'Can we visit the site during construction?' },
        answer: {
          ar: 'نعم، ونرحّب بذلك. نرتّب الزيارات مسبقًا مع مدير الموقع حرصًا على السلامة، إلى جانب تحديثات منتظمة عن سير العمل بين الزيارات.',
          en: 'Yes, and we welcome it. Visits are arranged in advance with the site manager for safety, alongside regular progress updates in between.',
        },
      },
      {
        question: { ar: 'هل هناك ضمان على الأعمال؟', en: 'Is there a warranty on the work?' },
        answer: {
          ar: 'تُكتب شروط الضمان في العقد، بما في ذلك الأعمال التي يشملها ومدته، ونشرحها معك قبل التوقيع.',
          en: 'The warranty terms, including what they cover and for how long, are written into the contract and explained to you before you sign.',
        },
      },
      {
        question: { ar: 'ماذا يحدث عند التسليم؟', en: 'What happens at handover?' },
        answer: {
          ar: 'نمرّ معك على المشروع خطوة بخطوة، ونسجّل أي ملاحظات لمعالجتها قبل الاستلام النهائي، ثم نسلّمك المستندات ومعلومات المواد المستخدمة.',
          en: 'We walk through the project with you, note any remaining items to fix before final acceptance, and then hand over the documents and information on the materials used.',
        },
      },
    ],
  },
]
