import { DisclosureList } from '@/components/ui/DisclosureList'

interface FaqGroupsProps {
  groups: { title: string; items: { question: string; answer: string }[] }[]
  className?: string
}

/**
 * FAQ questions (DESIGN_DIRECTION §3.7): grouped under titles, each question a native `<details>`
 * row separated by hairlines. Group titles are H2 (directly under the page H1, so no level is
 * skipped) styled at H3 size; questions are H3 styled at H4 size by `DisclosureList`.
 */
export function FaqGroups({ groups, className }: FaqGroupsProps) {
  return (
    <div className={`space-y-12 md:space-y-16 ${className ?? ''}`}>
      {groups.map((group, index) => (
        <section key={group.title} aria-labelledby={`faq-group-${index + 1}`}>
          <h2 id={`faq-group-${index + 1}`} className="text-h3 font-semibold">
            {group.title}
          </h2>
          <DisclosureList items={group.items} headingLevel="h3" className="mt-4" />
        </section>
      ))}
    </div>
  )
}
