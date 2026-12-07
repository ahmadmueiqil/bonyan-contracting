import type { ProcessStep } from '@/types'

/** "How we work" steps (Home). */
export const processSteps: readonly ProcessStep[] = [
  {
    title: { ar: 'فهم احتياجاتك', en: 'Understanding Your Needs' },
    description: {
      ar: 'نبدأ بفهم متطلبات المشروع وأهدافه.',
      en: 'We begin by understanding your project requirements and goals.',
    },
  },
  {
    title: { ar: 'التخطيط', en: 'Planning' },
    description: {
      ar: 'نحدد نطاق العمل والتصور المناسب للتنفيذ.',
      en: 'We define the scope and approach for execution.',
    },
  },
  {
    title: { ar: 'تنظيم العمل', en: 'Organizing the Work' },
    description: {
      ar: 'نرتب مراحل المشروع واحتياجاته.',
      en: 'We structure the project phases and requirements.',
    },
  },
  {
    title: { ar: 'التنفيذ والمتابعة', en: 'Execution & Follow-up' },
    description: {
      ar: 'نتابع سير العمل والاهتمام بالتفاصيل.',
      en: 'We monitor progress and focus on the details.',
    },
  },
  {
    title: { ar: 'مراجعة النتائج', en: 'Reviewing the Outcome' },
    description: {
      ar: 'نراجع الأعمال المنفذة ضمن نطاق المشروع.',
      en: 'We review completed work within the project scope.',
    },
  },
]
