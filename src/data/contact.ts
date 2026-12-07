import type { Localized } from '@/types'

/*
 * Contact page copy (M6, REQUIREMENTS §5/§6, DESIGN_DIRECTION §3.8). Drafted in M6.
 * The address and working hours are clearly labelled samples: city level only, no street,
 * no real office. Phone and email placeholders live in `config/site.ts`.
 * The demo notice and helper line live in the UI dictionary (`ui.ts`).
 */

export const contactPage = {
  lead: {
    ar: 'حدّثنا عن مشروعك السكني، أو اطّلع على بيانات التواصل النموذجية أدناه.',
    en: 'Tell us about your home project, or see the sample contact details below.',
  },
  formTitle: { ar: 'اطلب عرض سعر', en: 'Request a Quote' },
  infoTitle: { ar: 'معلومات التواصل', en: 'Contact Details' },
  submit: { ar: 'إرسال الطلب', en: 'Send Request' },
  /** First, empty option of each select. */
  choose: { ar: 'اختر…', en: 'Choose…' },
  addressLabel: { ar: 'العنوان', en: 'Address' },
  address: { ar: 'عنوان تجريبي — عمّان، الأردن', en: 'Sample address — Amman, Jordan' },
  hoursLabel: { ar: 'ساعات العمل', en: 'Working hours' },
  hours: {
    ar: 'الأحد – الخميس، 9:00 – 17:00 (مواعيد نموذجية)',
    en: 'Sunday – Thursday, 9:00 – 17:00 (sample hours)',
  },
  locationCaption: { ar: 'موقع نموذجي — لا يوجد عنوان حقيقي', en: 'Sample location — no real address' },
} satisfies Record<string, Localized>

/** Visible field labels, in the required order (REQUIREMENTS §6). */
export const contactFieldLabels = {
  name: { ar: 'الاسم', en: 'Name' },
  phone: { ar: 'رقم الهاتف', en: 'Phone' },
  email: { ar: 'البريد الإلكتروني', en: 'Email' },
  projectType: { ar: 'نوع المشروع', en: 'Project type' },
  city: { ar: 'المدينة', en: 'City' },
  message: { ar: 'الرسالة', en: 'Message' },
} satisfies Record<string, Localized>

interface Option {
  value: string
  label: Localized
}

/** Project type options (REQUIREMENTS §6). */
export const projectTypeOptions: readonly Option[] = [
  { value: 'new-construction', label: { ar: 'بناء جديد', en: 'New construction' } },
  { value: 'finishing', label: { ar: 'تشطيب', en: 'Finishing' } },
  { value: 'renovation', label: { ar: 'ترميم', en: 'Renovation' } },
  { value: 'supervision', label: { ar: 'إشراف هندسي', en: 'Supervision' } },
  { value: 'other', label: { ar: 'أخرى', en: 'Other' } },
]

/** City options (REQUIREMENTS §6), in the listed order. */
export const cityOptions: readonly Option[] = [
  { value: 'amman', label: { ar: 'عمّان', en: 'Amman' } },
  { value: 'irbid', label: { ar: 'إربد', en: 'Irbid' } },
  { value: 'zarqa', label: { ar: 'الزرقاء', en: 'Zarqa' } },
  { value: 'aqaba', label: { ar: 'العقبة', en: 'Aqaba' } },
  { value: 'salt', label: { ar: 'السلط', en: 'Salt' } },
  { value: 'madaba', label: { ar: 'مادبا', en: 'Madaba' } },
  { value: 'jerash', label: { ar: 'جرش', en: 'Jerash' } },
  { value: 'ajloun', label: { ar: 'عجلون', en: 'Ajloun' } },
  { value: 'karak', label: { ar: 'الكرك', en: 'Karak' } },
  { value: 'mafraq', label: { ar: 'المفرق', en: 'Mafraq' } },
  { value: 'tafilah', label: { ar: 'الطفيلة', en: 'Tafilah' } },
  { value: 'maan', label: { ar: 'معان', en: "Ma'an" } },
]
