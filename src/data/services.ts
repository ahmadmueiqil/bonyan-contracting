import { serviceLabels } from '@/config/routes'
import type { Localized, Service, ServiceSlug } from '@/types'

// Names come from `config/routes.ts` (single source). Summaries: owner-provided in M2 (renovation
// drafted). All other copy was drafted in M3 (owner-approved approach) and is pending owner review.
// Copy is descriptive only: no durations, prices, warranties, licences or statistics.

export const services: Record<ServiceSlug, Service> = {
  'new-construction': {
    slug: 'new-construction',
    title: serviceLabels['new-construction'],
    summary: {
      ar: 'حلول إنشائية متكاملة لتنفيذ المشاريع وفق نطاق العمل المحدد.',
      en: 'Integrated construction solutions delivered according to the defined project scope.',
    },
    intro: {
      ar: 'ننفّذ الفلل والمنازل السكنية الجديدة من الهيكل الإنشائي حتى التسليم. تسير كل مرحلة وفق المخططات المعتمدة ونطاق العمل المتفق عليه.',
      en: 'We build new villas and family houses, from the structural frame to handover. Each stage follows the approved drawings and the agreed scope of work.',
    },
    image: {
      name: 'service-construction',
      alt: {
        ar: 'فيلا سكنية قيد الإنشاء بهيكل خرساني مكتمل وسقالات',
        en: 'A residential villa under construction, with a completed concrete frame and scaffolding',
      },
    },
    glance: {
      suitedTo: { ar: 'الفلل والمنازل العائلية', en: 'Villas and family houses' },
      startsWith: { ar: 'زيارة الموقع ومراجعة المخططات', en: 'A site visit and a review of your drawings' },
      youReceive: { ar: 'نطاق عمل مكتوب وتحديثات في كل مرحلة', en: 'A written scope and updates at every stage' },
    },
    included: [
      { ar: 'تجهيز الموقع وتحديد المحاور', en: 'Site preparation and setting out' },
      { ar: 'الأساسات والهيكل الخرساني المسلح', en: 'Foundations and the reinforced concrete frame' },
      { ar: 'أعمال البناء والجدران الخارجية', en: 'Masonry and external walls' },
      { ar: 'تنسيق أعمال الكهرباء والتمديدات الصحية', en: 'Coordination of electrical and plumbing works' },
      { ar: 'أعمال السطح والعزل المائي', en: 'Roof works and waterproofing' },
      { ar: 'التسليم مع جولة على المنزل المنجز', en: 'Handover with a walkthrough of the finished house' },
    ],
    steps: [
      {
        title: { ar: 'المراجعة والتخطيط', en: 'Review and planning' },
        description: {
          ar: 'نراجع المخططات والموقع ومتطلباتك، ونتفق معك على نطاق العمل.',
          en: 'We review the drawings, the site and your requirements, and agree on the scope of work.',
        },
      },
      {
        title: { ar: 'الهيكل الإنشائي', en: 'Structure' },
        description: {
          ar: 'ننفّذ الأساسات والهيكل الإنشائي وفق المخططات المعتمدة.',
          en: 'We build the foundations and the structural frame according to the approved drawings.',
        },
      },
      {
        title: { ar: 'الجدران والتمديدات', en: 'Walls and services' },
        description: {
          ar: 'نستكمل الجدران والسطح والتمديدات وفق تسلسل مخطط.',
          en: 'We complete the walls, the roof and the building services in a planned sequence.',
        },
      },
      {
        title: { ar: 'التسليم', en: 'Handover' },
        description: {
          ar: 'نتجول معك في المنزل ونسلّمك الأعمال المنجزة.',
          en: 'We walk through the house with you and hand over the completed work.',
        },
      },
    ],
    faqs: [
      {
        question: {
          ar: 'هل يمكنكم التنفيذ وفق مخططات جاهزة لدينا؟',
          en: 'Can you build from drawings we already have?',
        },
        answer: {
          ar: 'نعم. نراجع المخططات أولًا ونناقش معك أي نقاط تحتاج إلى توضيح قبل بدء العمل.',
          en: 'Yes. We review your drawings first and discuss any points that need clarifying before work starts.',
        },
      },
      {
        question: { ar: 'كيف نبقى على اطلاع بسير العمل؟', en: 'How will we stay informed about progress?' },
        answer: {
          ar: 'نشاركك التحديثات في كل مرحلة، ونتفق معك على طريقة التواصل وتوقيته.',
          en: 'We share updates at every stage and agree with you on how and when we communicate.',
        },
      },
      {
        question: { ar: 'من يتولى الموافقات والتراخيص؟', en: 'Who takes care of approvals and permits?' },
        answer: {
          ar: 'نناقش معك الموافقات المطلوبة في مرحلة التخطيط، ونتفق على الجهة التي تُعدّ كل مستند.',
          en: 'We discuss the required approvals with you during planning and agree on who prepares each document.',
        },
      },
    ],
    ctaTitle: { ar: 'تخطط لبناء منزل جديد؟ لنتحدث عنه.', en: "Planning a new home? Let's talk about it." },
  },

  finishing: {
    slug: 'finishing',
    title: serviceLabels.finishing,
    summary: {
      ar: 'اهتمام بالتفاصيل والتناسق للوصول إلى نتيجة عملية وجمالية.',
      en: 'Attention to detail and consistency for practical and visually cohesive results.',
    },
    intro: {
      ar: 'ننفّذ أعمال التشطيب الداخلية والخارجية باهتمام بالتفاصيل، من القصارة حتى التركيبات النهائية. نتفق معك على المواد والتشطيبات قبل بدء العمل.',
      en: 'We carry out interior and exterior finishing with care for detail, from plastering to the final fixtures. Materials and finishes are agreed with you before work begins.',
    },
    image: {
      name: 'service-finishing',
      alt: {
        ar: 'غرفة معيشة مشطّبة ومضيئة بأرضية حجرية مصقولة ونوافذ كبيرة',
        en: 'A bright finished living room with a polished stone floor and large windows',
      },
    },
    glance: {
      suitedTo: { ar: 'المنازل الجديدة والمنازل التي تحتاج إلى تشطيب جديد', en: 'New homes and homes due for new finishes' },
      startsWith: { ar: 'جولة في الموقع والاتفاق على المواد', en: 'A site walkthrough and agreement on materials' },
      youReceive: { ar: 'خطة تشطيب لكل غرفة', en: 'A finishing plan for each room' },
    },
    included: [
      { ar: 'القصارة وتجهيز الجدران', en: 'Plastering and wall preparation' },
      { ar: 'تبليط الأرضيات والجدران، بما فيها الحجر', en: 'Floor and wall tiling, including stone' },
      { ar: 'الدهان والتشطيبات الديكورية', en: 'Painting and decorative finishes' },
      { ar: 'الأسقف الجبسية وتنسيق الإنارة', en: 'Gypsum ceilings and lighting coordination' },
      { ar: 'الأبواب وأعمال النجارة والخزائن المدمجة', en: 'Doors, joinery and built-in units' },
      { ar: 'تجهيز المطابخ والحمامات', en: 'Kitchen and bathroom fit-out' },
    ],
    steps: [
      {
        title: { ar: 'اختيار المواد', en: 'Choosing materials' },
        description: {
          ar: 'نتفق معك على المواد والألوان والتشطيبات لكل غرفة.',
          en: 'We agree on materials, colours and finishes with you, room by room.',
        },
      },
      {
        title: { ar: 'التجهيز', en: 'Preparation' },
        description: {
          ar: 'نجهّز الجدران والأرضيات والأسقف لتكون أساسًا سليمًا لكل تشطيب.',
          en: 'We prepare walls, floors and ceilings so that every finish has a sound base.',
        },
      },
      {
        title: { ar: 'التنفيذ', en: 'Installation' },
        description: {
          ar: 'ننفّذ أعمال التشطيب بترتيب مخطط مع الحفاظ على نظافة الموقع.',
          en: 'We carry out the finishing works in a planned order and keep the site tidy.',
        },
      },
      {
        title: { ar: 'المراجعة النهائية', en: 'Final review' },
        description: {
          ar: 'نراجع كل غرفة معك ونستكمل أي تفاصيل متبقية.',
          en: 'We review every room with you and complete any remaining details.',
        },
      },
    ],
    faqs: [
      {
        question: { ar: 'هل يمكننا اختيار المواد بأنفسنا؟', en: 'Can we choose the materials ourselves?' },
        answer: {
          ar: 'نعم. يمكنك اختيار المواد بنفسك، أو أن تطلب منا خيارات تناسب التصميم والميزانية التي تفكر فيها.',
          en: 'Yes. You can choose the materials yourself, or ask us for options that suit the design and budget you have in mind.',
        },
      },
      {
        question: {
          ar: 'هل تنفذون التشطيب لمبانٍ بناها مقاول آخر؟',
          en: 'Do you finish homes built by another contractor?',
        },
        answer: {
          ar: 'نعم. نعاين الأعمال القائمة أولًا، ونتفق معك على أي تجهيزات لازمة.',
          en: 'Yes. We inspect the existing work first and agree with you on any preparation needed.',
        },
      },
      {
        question: {
          ar: 'هل يمكن التشطيب على مراحل أثناء سكننا في المنزل؟',
          en: 'Can the finishing be done in stages while we live in the house?',
        },
        answer: {
          ar: 'يعتمد ذلك على نطاق العمل. نناقش معك تسلسل الأعمال منذ البداية لتقليل أثرها على حياتكم اليومية.',
          en: 'That depends on the scope. We discuss the order of works with you from the start to keep the disruption to daily life low.',
        },
      },
    ],
    ctaTitle: { ar: 'هل منزلك جاهز للتشطيب؟ حدّثنا عنه.', en: 'Is your home ready for finishing? Tell us about it.' },
  },

  renovation: {
    slug: 'renovation',
    title: serviceLabels.renovation,
    // Summary drafted in M2 (owner-approved approach); wording pending owner review.
    summary: {
      ar: 'ترميم وتجديد المباني القائمة مع الحفاظ على طابعها وتحسين وظيفتها.',
      en: 'Renovating existing homes while preserving their character and improving how they work.',
    },
    intro: {
      ar: 'نرمّم المنازل القائمة ونجددها، بما فيها البيوت الحجرية التقليدية. هدفنا تحسين وظيفة المنزل مع احترام طابعه الأصيل.',
      en: 'We renovate and restore existing homes, including traditional stone houses. The aim is to improve how the home works while respecting its original character.',
    },
    image: {
      name: 'service-renovation',
      alt: {
        ar: 'غرفة معيشة قبل الترميم وبعده: نصفها أثناء العمل بقصارة غير مدهونة وسلّم، والنصف الآخر مشطّب بأرضية حجرية ونوافذ كبيرة.',
        en: 'A living room before and after renovation: one half mid-work with bare plaster and a ladder, the other half finished with a stone floor and large windows.',
      },
    },
    glance: {
      suitedTo: { ar: 'المنازل القديمة والبيوت الحجرية التقليدية', en: 'Older homes and traditional stone houses' },
      startsWith: { ar: 'معاينة المبنى القائم', en: 'An inspection of the existing building' },
      youReceive: { ar: 'قائمة أعمال واضحة مرتبة حسب الأولوية', en: 'A clear list of works, ordered by priority' },
    },
    included: [
      { ar: 'معاينة المبنى القائم وتقييم حالته', en: 'Inspection and assessment of the existing building' },
      { ar: 'تنظيف الواجهات الحجرية وإعادة كحلتها', en: 'Cleaning and repointing stone facades' },
      { ar: 'إصلاح الأسطح والجدران والقصارة', en: 'Repairs to roofs, walls and plaster' },
      { ar: 'تحديث التمديدات الكهربائية والصحية', en: 'Updating electrical and plumbing services' },
      { ar: 'إعادة تنظيم المساحات الداخلية', en: 'Reorganising interior spaces' },
      { ar: 'تجديد التشطيبات الداخلية والخارجية', en: 'Renewing interior and exterior finishes' },
    ],
    steps: [
      {
        title: { ar: 'المعاينة', en: 'Inspection' },
        description: {
          ar: 'نعاين المبنى ونحدد ما يجب الحفاظ عليه أو إصلاحه أو استبداله.',
          en: 'We inspect the building and note what should be kept, repaired or replaced.',
        },
      },
      {
        title: { ar: 'خطة الترميم', en: 'Renovation plan' },
        description: {
          ar: 'نتفق معك على الأولويات وترتيب الأعمال.',
          en: 'We agree on the priorities and the order of works with you.',
        },
      },
      {
        title: { ar: 'التنفيذ', en: 'Works' },
        description: {
          ar: 'ننفّذ الإصلاحات والتحديثات مع حماية الأجزاء التي نحافظ عليها.',
          en: 'We carry out the repairs and upgrades while protecting the parts being kept.',
        },
      },
      {
        title: { ar: 'التسليم', en: 'Handover' },
        description: {
          ar: 'نراجع المنزل بعد الترميم معك ونسلّمه.',
          en: 'We review the renovated home with you and hand it over.',
        },
      },
    ],
    faqs: [
      {
        question: { ar: 'هل يمكنكم الحفاظ على الحجر الأصلي؟', en: 'Can you keep the original stone?' },
        answer: {
          ar: 'حين يكون الحجر بحالة جيدة نسعى إلى الحفاظ عليه وتنظيفه، ونناقش معك القطع التالفة قبل استبدال أي منها.',
          en: 'Where the stone is in good condition, we aim to keep and clean it. Damaged pieces are discussed with you before anything is replaced.',
        },
      },
      {
        question: {
          ar: 'هل يمكننا البقاء في المنزل أثناء الترميم؟',
          en: 'Can we stay in the house during the renovation?',
        },
        answer: {
          ar: 'يعتمد ذلك على حجم الأعمال. نناقش ذلك معك في مرحلة التخطيط ونقترح ترتيبًا مناسبًا للأعمال.',
          en: 'That depends on the extent of the works. We discuss it with you during planning and suggest a sensible order of works.',
        },
      },
      {
        question: { ar: 'هل ترممون جزءًا من المنزل فقط؟', en: 'Do you renovate just part of a house?' },
        answer: {
          ar: 'نعم. يمكن أن يشمل الترميم غرفة واحدة أو واجهة أو المنزل كاملًا.',
          en: 'Yes. A renovation can cover a single room, a facade or the whole house.',
        },
      },
    ],
    ctaTitle: {
      ar: 'لديك منزل يحتاج إلى ترميم؟ دعنا نلقي نظرة.',
      en: "Have a home that needs renovating? Let's take a look.",
    },
  },

  supervision: {
    slug: 'supervision',
    title: serviceLabels.supervision,
    summary: {
      ar: 'تنظيم مراحل العمل ومتابعة التنفيذ لتحقيق سير عمل واضح.',
      en: 'Organizing project phases and following up on execution for a clear workflow.',
    },
    intro: {
      ar: 'نشرف على تنفيذ المشاريع السكنية نيابةً عن المالك، ونتابع العمل في الموقع في كل مرحلة. وتحصل على تقارير منتظمة وواضحة عن سير العمل وأي ملاحظات.',
      en: "We supervise residential construction on the owner's behalf, following the work on site at every stage. You receive regular, clear reports on progress and on anything that needs attention.",
    },
    image: {
      name: 'service-supervision',
      alt: {
        ar: 'عاملان في الموقع يراجعان المخططات أمام مبنى قيد الإنشاء',
        en: 'Two site workers reviewing drawings in front of a building under construction',
      },
    },
    glance: {
      suitedTo: {
        ar: 'الملّاك الراغبون في متابعة مستقلة لمشروعهم',
        en: 'Owners who want independent follow-up of their project',
      },
      startsWith: { ar: 'مراجعة المخططات ونطاق العقد', en: 'A review of the drawings and the contract scope' },
      youReceive: { ar: 'تقارير موقع مكتوبة في كل مرحلة', en: 'Written site reports at every stage' },
    },
    included: [
      { ar: 'مراجعة المخططات والمواصفات', en: 'Review of drawings and specifications' },
      { ar: 'زيارات موقع منتظمة', en: 'Regular site visits' },
      { ar: 'مطابقة الأعمال المنفذة للمخططات', en: 'Checking the work against the drawings' },
      { ar: 'متابعة المواد الموردة إلى الموقع', en: 'Following up on materials delivered to site' },
      { ar: 'تقارير تقدّم مصحوبة بالصور', en: 'Progress reports with photos' },
      { ar: 'التنسيق بين المالك والمقاول', en: 'Coordination between the owner and the contractor' },
    ],
    steps: [
      {
        title: { ar: 'مراجعة المستندات', en: 'Document review' },
        description: {
          ar: 'نراجع المخططات والمواصفات ونطاق العمل.',
          en: 'We review the drawings, the specifications and the scope of work.',
        },
      },
      {
        title: { ar: 'المتابعة الميدانية', en: 'Site follow-up' },
        description: {
          ar: 'نزور الموقع في المراحل الرئيسية ونطابق الأعمال مع المخططات.',
          en: 'We visit the site at the key stages and check the work against the drawings.',
        },
      },
      {
        title: { ar: 'التقارير', en: 'Reporting' },
        description: {
          ar: 'نشاركك تقارير مكتوبة وننبهك إلى ما يحتاج إلى قرارك.',
          en: 'We share written reports and point out anything that needs your decision.',
        },
      },
      {
        title: { ar: 'الاستلام النهائي', en: 'Final inspection' },
        description: {
          ar: 'نعاين الأعمال المنجزة معك قبل الاستلام.',
          en: 'We inspect the completed work with you before handover.',
        },
      },
    ],
    faqs: [
      {
        question: {
          ar: 'هل يمكنكم الإشراف على مشروع ينفّذه مقاول آخر؟',
          en: 'Can you supervise a project built by another contractor?',
        },
        answer: {
          ar: 'نعم. الإشراف مستقل عن الجهة التي تنفذ الأعمال.',
          en: 'Yes. Supervision is independent of whoever carries out the work.',
        },
      },
      {
        question: { ar: 'كم مرة تزورون الموقع؟', en: 'How often do you visit the site?' },
        answer: {
          ar: 'يُتفق على جدول الزيارات في البداية، ويتبع المراحل الرئيسية للمشروع.',
          en: 'The visit schedule is agreed at the start and follows the key stages of the project.',
        },
      },
      {
        question: { ar: 'ماذا تتضمن التقارير؟', en: 'What do the reports include?' },
        answer: {
          ar: 'يصف كل تقرير الأعمال المنجزة والملاحظات على الجودة والنقاط التي تحتاج إلى اهتمامك.',
          en: 'Each report describes the work completed, observations on quality, and points that need your attention.',
        },
      },
    ],
    ctaTitle: {
      ar: 'تحتاج إلى من يتابع مشروعك؟ تواصل معنا.',
      en: 'Need someone to follow up on your project? Get in touch.',
    },
  },
}

/** Services page copy (DESIGN_DIRECTION §3.3). Drafted in M3, pending owner review. */
export const servicesPage = {
  lead: {
    ar: 'أربع خدمات سكنية، تُنفَّذ كل منها بنطاق عمل واضح وتسلسل مخطط للأعمال وتواصل منتظم.',
    en: 'Four residential services, each delivered with a clear scope, a planned sequence of work and regular communication.',
  },
  learnMore: { ar: 'اعرف المزيد', en: 'Learn more' },
  ctaLine: {
    ar: 'لست متأكدًا من الخدمة المناسبة لمشروعك؟ حدّثنا عنه.',
    en: 'Not sure which service fits your project? Tell us about it.',
  },
} satisfies Record<string, Localized>

/** Service detail headings (DESIGN_DIRECTION §3.4). Drafted in M3, pending owner review. */
export const serviceDetailText = {
  /** Eyebrow above the H1; `{number}` is 01–04. */
  eyebrow: { ar: 'الخدمة {number}', en: 'Service {number}' },
  glanceTitle: { ar: 'لمحة سريعة', en: 'At a glance' },
  suitedTo: { ar: 'لمن هذه الخدمة', en: 'Suited to' },
  startsWith: { ar: 'نقطة البداية', en: 'Starts with' },
  youReceive: { ar: 'ما تحصل عليه', en: 'You receive' },
  includedTitle: { ar: 'ما تشمله الخدمة', en: "What's included" },
  stepsTitle: { ar: 'كيف ننفّذ هذه الخدمة', en: 'How we deliver this service' },
  faqTitle: { ar: 'أسئلة حول هذه الخدمة', en: 'Questions about this service' },
} satisfies Record<string, Localized>
