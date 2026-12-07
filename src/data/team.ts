import type { TeamMember } from '@/types'

/**
 * Sample leadership team (About page, DESIGN_DIRECTION §3.2). All people are fictional and shown
 * with a visible "Sample" tag; no portraits. Initials are Arabic letters on the Arabic page and
 * Latin letters on the English page. Drafted in M5, pending owner review.
 */
export const team: readonly TeamMember[] = [
  {
    name: { ar: 'سامي العمري', en: 'Sami Al-Omari' },
    role: { ar: 'المدير العام', en: 'Managing Director' },
    initials: { ar: 'س ع', en: 'SO' },
  },
  {
    name: { ar: 'رنا الخطيب', en: 'Rana Al-Khatib' },
    role: { ar: 'رئيسة القسم الهندسي', en: 'Head of Engineering' },
    initials: { ar: 'ر خ', en: 'RK' },
  },
  {
    name: { ar: 'خالد المصري', en: 'Khaled Al-Masri' },
    role: { ar: 'مدير المواقع', en: 'Site Manager' },
    initials: { ar: 'خ م', en: 'KM' },
  },
]
