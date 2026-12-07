import type { Localized, Project } from '@/types'

/**
 * Sample projects: fictional portfolio concepts, not real completed work (REQUIREMENTS §2).
 * Ordered by slug. Slugs `project-1` … `project-6` are kept (owner, M4).
 */
export const projects: readonly Project[] = [
  {
    slug: 'project-1',
    type: 'new-build',
    title: { ar: 'فيلا سكنية عصرية', en: 'Modern Residential Villa' },
    summary: {
      ar: 'تصور لمشروع سكني يجمع بين التصميم العصري والاهتمام بالتفاصيل المعمارية.',
      en: 'A residential concept combining modern design with attention to architectural detail.',
    },
    city: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    scope: {
      ar: 'تنفيذ كامل لفيلا من ثلاثة طوابق',
      en: 'Full construction of a three-storey villa',
    },
    overview: {
      ar: 'تصور افتراضي لفيلا عائلية من ثلاثة طوابق بواجهة من الحجر الجيري واللياسة البيضاء، من الهيكل الإنشائي حتى التشطيبات النهائية. تضم مدخلًا بارتفاع طابقين وحديقة وممرًا للسيارات.',
      en: 'A sample concept for a three-storey family villa in limestone and white render, from the structural frame to the final finishes. It includes a double-height entrance hall, a garden and a driveway.',
    },
    challenge: {
      ar: 'طلب التصور مساحات رحبة ومضيئة ومظهرًا عصريًا ينسجم في الوقت نفسه مع البيوت الحجرية في الحي.',
      en: 'The brief asked for generous, light-filled spaces and a contemporary look that still sits comfortably among the stone houses of the neighbourhood.',
    },
    solution: {
      ar: 'تمنح القاعدة الحجرية والكتل العلوية ذات اللياسة البيضاء الواجهة طابعًا هادئًا ومحليًا. ويُدخل المدخل المرتفع بدرجه الحجري ونافذته الكبيرة ضوء النهار إلى عمق المنزل.',
      en: 'A limestone base with white-rendered upper volumes keeps the facade calm and local. A double-height entrance hall with a stone staircase and a large window brings daylight deep into the house.',
    },
    result: {
      ar: 'منزل عائلي عصري بتوزيع واضح للمساحات، وقاعة مركزية مضيئة، وواجهة تناسب شارعها.',
      en: 'A contemporary family home with a clear layout, a bright central hall and a facade that suits its street.',
    },
    cover: {
      name: 'project-1-cover',
      alt: {
        ar: 'فيلا عائلية معاصرة من ثلاثة طوابق بواجهة من الحجر واللياسة البيضاء مع حديقة وممر للسيارات',
        en: 'Contemporary three-storey family villa in limestone and white render, with a garden and driveway',
      },
    },
    detail: {
      name: 'project-1-detail',
      alt: {
        ar: 'مدخل بارتفاع طابقين مع درج حجري ونافذة كبيرة',
        en: 'Double-height entrance hall with a stone staircase and a large window',
      },
    },
  },
  {
    slug: 'project-2',
    type: 'new-build',
    // Drafted in M4 from the image brief (owner-approved mapping); wording pending owner review.
    title: { ar: 'منزل عائلي على منحدر', en: 'Hillside Family House' },
    summary: {
      ar: 'تصور لمنزل عائلي من طابقين على أرض منحدرة، بحديقة متدرجة وواجهة حجرية.',
      en: 'A concept for a two-storey family house on a sloped plot, with a terraced garden and stone cladding.',
    },
    city: { ar: 'السلط، الأردن', en: 'Salt, Jordan' },
    scope: {
      ar: 'بناء منزل جديد من طابقين على أرض منحدرة',
      en: 'New two-storey house on a sloped plot',
    },
    overview: {
      ar: 'تصور افتراضي لمنزل عائلي مدمج من طابقين على أرض منحدرة، بكسوة من الحجر الجيري وحديقة متدرجة ومطبخ وغرفة طعام مفتوحين.',
      en: 'A sample concept for a compact two-storey family house on a sloping plot, with limestone cladding, a terraced garden and an open-plan kitchen and dining area.',
    },
    challenge: {
      ar: 'جعل انحدار الأرض تخطيط المداخل والأساسات والمساحات الخارجية أصعب منه على أرض مستوية.',
      en: 'The slope of the plot made access, foundations and outdoor space harder to plan than on flat ground.',
    },
    solution: {
      ar: 'يتدرج المنزل مع الأرض، وتُنظَّم الحديقة في مصاطب تسندها جدران استنادية. وفي الداخل يشكل المطبخ وغرفة الطعام مساحة واحدة مفتوحة بتشطيبات من الخشب الفاتح والحجر.',
      en: 'The house steps with the land, and the garden is laid out in terraces held by retaining walls. Inside, the kitchen and dining area form one open space finished in light wood and stone.',
    },
    result: {
      ar: 'منزل مدمج يتعامل مع طبيعة موقعه، بمستويات حديقة قابلة للاستخدام ومساحة معيشة مفتوحة ومضيئة.',
      en: 'A compact home that works with its site, with usable garden levels and a bright, open living area.',
    },
    cover: {
      name: 'project-2-cover',
      alt: {
        ar: 'منزل حديث من طابقين على أرض منحدرة بحديقة متدرجة وكسوة من الحجر الجيري',
        en: 'Compact modern two-storey house on a sloped plot, with a terraced garden and limestone cladding',
      },
    },
    detail: {
      name: 'project-2-detail',
      alt: {
        ar: 'مطبخ وغرفة طعام مفتوحان بالخشب الفاتح والحجر وإضاءة طبيعية',
        en: 'Open-plan kitchen and dining area in light wood and stone, with natural light',
      },
    },
  },
  {
    slug: 'project-3',
    type: 'new-build',
    title: { ar: 'مبنى سكني متعدد الوحدات', en: 'Multi-Unit Residential Building' },
    summary: {
      ar: 'نموذج لمشروع سكني يركز على الاستخدام العملي للمساحات والتصميم المتناسق.',
      en: 'A residential concept focused on practical space planning and cohesive design.',
    },
    city: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    scope: {
      ar: 'بناء مبنى سكني جديد من أربعة طوابق',
      en: 'New four-storey apartment building',
    },
    overview: {
      ar: 'تصور افتراضي لمبنى سكني من أربعة طوابق بواجهة من الحجر الجيري وشرفات، من الهيكل الإنشائي حتى الشقق المشطّبة.',
      en: 'A sample concept for a four-storey residential building with a limestone facade and balconies, from the structure to the finished apartments.',
    },
    challenge: {
      ar: 'كان على عدة شقق أن تتشارك هيكلًا واحدًا، مع حاجة كل منها إلى توزيع عملي وإضاءة طبيعية ومساحة خارجية خاصة.',
      en: 'Several apartments had to share one structure, while each still needed a practical layout, natural light and private outdoor space.',
    },
    solution: {
      ar: 'تُبقي المخططات المتكررة للطوابق التنفيذ منظمًا، ولكل شقة شرفة على الواجهة الأمامية. وتعتمد الحمامات بلاطًا كبير الحجم وتفاصيل بسيطة سهلة الصيانة.',
      en: 'Repeated floor plans keep construction orderly, and every apartment has a balcony on the street facade. Bathrooms use large-format tiles and simple details that are easy to maintain.',
    },
    result: {
      ar: 'مبنى متناسق بتوزيعات واضحة للشقق وتشطيبات موحدة وواجهة حجرية هادئة.',
      en: 'A cohesive building with clear apartment layouts, consistent finishes and a calm stone facade.',
    },
    cover: {
      name: 'project-3-cover',
      alt: {
        ar: 'مبنى سكني من أربعة طوابق بواجهة حجرية وشرفات في ضوء الغروب',
        en: 'Four-storey residential building with a limestone facade and balconies at golden hour',
      },
    },
    detail: {
      name: 'project-3-detail',
      alt: {
        ar: 'حمّام شقة حديث ببلاط كبير الحجم وخطوط بسيطة',
        en: 'Modern apartment bathroom with large-format tiles and clean lines',
      },
    },
  },
  {
    slug: 'project-4',
    type: 'renovation',
    // Replaces the brief's commercial concept (out of scope, REQUIREMENTS §3/§14); owner decision.
    title: { ar: 'ترميم بيت حجري تقليدي', en: 'Traditional Stone House Restoration' },
    summary: {
      ar: 'تصور لترميم بيت حجري تقليدي يجمع بين الحفاظ على طابعه الأصيل والوظيفة العملية.',
      en: 'A restoration concept combining the original character of a traditional stone house with practical functionality.',
    },
    city: { ar: 'إربد، الأردن', en: 'Irbid, Jordan' },
    scope: {
      ar: 'ترميم بيت حجري تقليدي',
      en: 'Restoration of a traditional stone house',
    },
    overview: {
      ar: 'تصور افتراضي لترميم بيت حجري تقليدي بنوافذ مقوسة وفناء صغير، مع الحفاظ على طابعه وتحديثه ليناسب الحياة اليومية.',
      en: 'A sample concept for restoring a traditional stone house with arched windows and a small courtyard, keeping its character while updating it for daily life.',
    },
    challenge: {
      ar: 'كانت الحجارة متقادمة والتمديدات قديمة، وكان لا بد من الحفاظ على الأقواس والجدران الحجرية بدل تغطيتها.',
      en: 'The stonework had aged and the services were outdated, and the arches and stone walls had to be kept rather than covered up.',
    },
    solution: {
      ar: 'نُظّف الحجر وأعيدت كحلته، ورُممت الأقواس وبقيت ظاهرة. وحُدّثت التمديدات داخل المنزل بأقل تدخل ممكن في بنيته الأصلية.',
      en: 'The stone was cleaned and repointed, and the arches were repaired and left visible. Services were updated inside the house with as little disturbance to the original structure as possible.',
    },
    result: {
      ar: 'منزل مرمم تبقى فيه الأقواس الأصلية والحجر الظاهر العنصرين الأبرز، بمساحات داخلية تناسب الحياة المعاصرة.',
      en: 'A restored home where the original arches and exposed stone remain the main features, with interiors suited to modern living.',
    },
    cover: {
      name: 'project-4-cover',
      alt: {
        ar: 'بيت حجري تقليدي بعد الترميم بنوافذ مقوسة وفناء صغير',
        en: 'Restored traditional stone house with arched windows and a small courtyard',
      },
    },
    detail: {
      name: 'project-4-detail',
      alt: {
        ar: 'مساحة داخلية مرممة بمدخل مقوس وجدار حجري ظاهر',
        en: 'Restored interior with an arched doorway and an exposed stone wall',
      },
    },
  },
  {
    slug: 'project-5',
    type: 'finishing',
    // Drafted in M4 from the image brief (owner-approved mapping); wording pending owner review.
    title: { ar: 'تشطيب فيلا متكامل', en: 'Villa Full Finishing' },
    summary: {
      ar: 'تصور لتشطيب فيلا من الداخل والخارج، من الواجهة والحديقة الأمامية حتى الغرف الداخلية.',
      en: 'A concept for finishing a villa inside and out, from the facade and front garden to the interior rooms.',
    },
    city: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    scope: {
      ar: 'تشطيب داخلي وخارجي لفيلا',
      en: 'Interior and exterior finishing of a villa',
    },
    overview: {
      ar: 'تصور افتراضي لتشطيب فيلا من الداخل والخارج: الحديقة الأمامية والسور الحجري والإنارة الخارجية، والمساحات الداخلية مثل غرفة النوم الرئيسية.',
      en: 'A sample concept for finishing a villa inside and out: the front garden, stone fence and exterior lighting, and interiors such as the master bedroom.',
    },
    challenge: {
      ar: 'كان الهيكل مكتملًا، لكن جميع التشطيبات لم تُختر بعد، وكان على الداخل والخارج أن يبدوا تصميمًا واحدًا.',
      en: 'The structure was complete, but every finish was still to be chosen, and the inside and outside had to read as one design.',
    },
    solution: {
      ar: 'اتُّفق على المواد والألوان غرفةً غرفة ضمن لوحة ألوان هادئة. في الخارج يحيط السور الحجري والنباتات والإنارة بالمدخل، وفي الداخل تُبقي الأرضيات الخشبية والخزائن المدمجة الغرف بسيطة.',
      en: 'Materials and colours were agreed room by room around a neutral palette. Outside, a stone fence, planting and lighting frame the entrance; inside, wood floors and built-in wardrobes keep the rooms simple.',
    },
    result: {
      ar: 'فيلا بتشطيبات متناسقة من الشارع حتى غرف النوم، جاهزة للسكن.',
      en: 'A villa with consistent finishes from the street to the bedrooms, ready to move into.',
    },
    cover: {
      name: 'project-5-cover',
      alt: {
        ar: 'واجهة فيلا بعد التشطيب الكامل مع حديقة أمامية وسور حجري وإنارة عند المساء',
        en: 'Villa exterior after full finishing, with a landscaped front garden, stone fence and lighting at dusk',
      },
    },
    detail: {
      name: 'project-5-detail',
      alt: {
        ar: 'غرفة نوم رئيسية بألوان هادئة وأرضية خشبية وجدار خزائن',
        en: 'Master bedroom in neutral tones with a wood floor and a wall of wardrobes',
      },
    },
  },
  {
    slug: 'project-6',
    type: 'renovation',
    // Drafted in M4 from the image brief (owner-approved mapping); wording pending owner review.
    title: { ar: 'إضافة طابق ثانٍ لمنزل قائم', en: 'Second-Floor Home Extension' },
    summary: {
      ar: 'تصور لإضافة طابق ثانٍ إلى منزل قائم بحجر مطابق للواجهة الأصلية وسطح قابل للاستخدام.',
      en: 'A concept for adding a second floor to an existing house, in stone matching the original facade, with a usable roof terrace.',
    },
    city: { ar: 'مادبا، الأردن', en: 'Madaba, Jordan' },
    scope: {
      ar: 'إضافة طابق ثانٍ إلى منزل قائم',
      en: 'Second-floor extension of an existing house',
    },
    overview: {
      ar: 'تصور افتراضي لإضافة طابق ثانٍ إلى منزل قائم، بحجر جيري يطابق الواجهة الأصلية، مع تراس على السطح فوقه.',
      en: 'A sample concept for adding a second floor to an existing house, in limestone that matches the original facade, with a rooftop terrace above.',
    },
    challenge: {
      ar: 'كان على الطابق الجديد أن يُبنى فوق هيكل قائم وأن يطابق الحجر الأصلي، مع استمرار استخدام الطابق الأرضي.',
      en: 'The new floor had to sit on an existing structure and match the original stone, while the ground floor stayed in use.',
    },
    solution: {
      ar: 'قُيّم الهيكل القائم قبل تصميم الطابق الجديد. وتستخدم الجدران الجديدة حجرًا جيريًا مطابقًا مع وصلة نظيفة بين القديم والجديد، وتحول السطح إلى تراس بجلسة خارجية.',
      en: 'The existing structure was assessed before the new floor was designed. The new walls use matching limestone with a clean junction between old and new, and the roof became a terrace with seating.',
    },
    result: {
      ar: 'منزل عائلي أوسع يبدو مبنى واحدًا، مع تراس جديد يطل على التلال المحيطة.',
      en: 'A larger family home that reads as one building, with a new terrace overlooking the surrounding hills.',
    },
    cover: {
      name: 'project-6-cover',
      alt: {
        ar: 'منزل قائم أضيف إليه طابق ثانٍ بحجر جيري مطابق ووصلة نظيفة بين الطابقين',
        en: 'Existing house with a new second floor in matching limestone and a clean junction between the floors',
      },
    },
    detail: {
      name: 'project-6-detail',
      alt: {
        ar: 'تراس على السطح بجلسة خارجية وإطلالة على تلال متموجة',
        en: 'Rooftop terrace with a seating area and a view over rolling hills',
      },
    },
  },
]

/** Projects page copy (DESIGN_DIRECTION §3.5). Drafted in M4, pending owner review. */
export const projectsPage = {
  lead: {
    ar: 'نماذج لمشاريع سكنية افتراضية في البناء الجديد والتشطيب والترميم، تعرض أسلوبنا في العمل.',
    en: 'Fictional residential concepts in new builds, finishing and renovation that show how we approach our work.',
  },
  filterLabel: { ar: 'تصفية المشاريع حسب النوع', en: 'Filter projects by type' },
  all: { ar: 'الكل', en: 'All' },
  /** Screen-reader result announcement; `{count}` is the number of tiles shown. */
  shown: { ar: 'عدد المشاريع المعروضة: {count}', en: 'Projects shown: {count}' },
  ctaLine: {
    ar: 'تخطط لمشروع مشابه؟ حدّثنا عنه.',
    en: 'Planning something similar? Tell us about your project.',
  },
} satisfies Record<string, Localized>

/** Project detail labels (DESIGN_DIRECTION §3.6). Drafted in M4, pending owner review. */
export const projectDetailText = {
  type: { ar: 'نوع المشروع', en: 'Type' },
  location: { ar: 'الموقع (افتراضي)', en: 'Location (sample)' },
  scope: { ar: 'النطاق', en: 'Scope' },
  summaryTitle: { ar: 'ملخص المشروع', en: 'Project summary' },
  challenge: { ar: 'التحدي', en: 'Challenge' },
  solution: { ar: 'الحل', en: 'Solution' },
  result: { ar: 'النتيجة', en: 'Result' },
  galleryTitle: { ar: 'صور المشروع', en: 'Project images' },
  ctaLine: { ar: 'مهتم بمشروع مشابه؟', en: 'Interested in a similar project?' },
  allProjects: { ar: 'جميع المشاريع', en: 'All projects' },
} satisfies Record<string, Localized>
