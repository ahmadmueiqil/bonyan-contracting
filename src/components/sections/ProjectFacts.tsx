interface ProjectFactsProps {
  facts: { label: string; value: string }[]
  className?: string
}

/**
 * Project facts bar (DESIGN_DIRECTION §3.6, §6): hairline-bordered definition list of three facts
 * (Type, Location, Scope). Inline from `md`, stacked with hairlines between on mobile.
 */
export function ProjectFacts({ facts, className }: ProjectFactsProps) {
  return (
    <dl className={`grid border-y border-border-subtle md:grid-cols-3 ${className ?? ''}`}>
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="border-b border-border-subtle py-4 last:border-b-0 md:border-b-0 md:border-s md:px-6 md:first:border-s-0 md:first:ps-0"
        >
          <dt className="text-small text-ink-muted">{fact.label}</dt>
          <dd className="mt-1 font-semibold text-navy">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
