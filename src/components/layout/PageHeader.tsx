import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { ReactNode } from 'react'
import type { Breadcrumb } from '@/types'
import { Breadcrumbs } from './Breadcrumbs'

interface PageHeaderProps {
  /** The page's breadcrumb trail: the same array as `PageMeta.breadcrumbs` (JSON-LD match). */
  breadcrumbs: Breadcrumb[]
  title: string
  eyebrow?: string
  lead?: string
  /** Optional content below the heading, inside the header (e.g. the project facts bar). */
  children?: ReactNode
}

/**
 * Inner-page header (DESIGN_DIRECTION §3): breadcrumbs, optional eyebrow, H1 and lead on white,
 * `py-12 md:py-16`, followed by a hairline. Optional children render below the heading.
 */
export function PageHeader({ breadcrumbs, title, eyebrow, lead, children }: PageHeaderProps) {
  return (
    <div className="border-b border-border-subtle">
      <Container className="py-12 md:py-16">
        <Breadcrumbs items={breadcrumbs} />
        <SectionHeading level="h1" eyebrow={eyebrow} title={title} lead={lead} className="mt-6" />
        {children}
      </Container>
    </div>
  )
}
