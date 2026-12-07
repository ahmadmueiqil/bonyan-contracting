import type { FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { SelectField, type SelectOption } from '@/components/ui/SelectField'
import { TextAreaField } from '@/components/ui/TextAreaField'
import { TextField } from '@/components/ui/TextField'

interface ContactFormProps {
  title: string
  /** Visible demo notice above the fields. */
  notice: string
  labels: { name: string; phone: string; email: string; projectType: string; city: string; message: string }
  projectTypes: SelectOption[]
  cities: SelectOption[]
  /** First, empty option of each select ("Choose…"). */
  choose: string
  submitLabel: string
  /** Visible line beside the disabled button, explaining why it is disabled. */
  helper: string
  className?: string
}

// Safeguard only: the submit button is disabled, so the form cannot be submitted; this keeps
// any other path (e.g. a future change) from navigating. Nothing is read, stored or sent.
function preventSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
}

/**
 * Display-only quote-request form (REQUIREMENTS §6, DESIGN_DIRECTION §3.8): white card with a
 * stone demo callout, editable fields (two columns from `md`, labels above), a disabled submit
 * button and a visible helper line. Uncontrolled fields: values are never held in state, read,
 * validated, stored, logged or sent. No `action`, no `required`, `noValidate`.
 */
export function ContactForm({
  title,
  notice,
  labels,
  projectTypes,
  cities,
  choose,
  submitLabel,
  helper,
  className,
}: ContactFormProps) {
  return (
    <div className={`rounded-xl border border-border-subtle bg-white p-6 lg:p-8 ${className ?? ''}`}>
      <h2 id="contact-form-title" className="text-h3 font-semibold">
        {title}
      </h2>
      <p role="note" className="mt-4 flex gap-3 rounded-xl bg-stone p-4 text-ink">
        <Icon name="info" className="mt-0.5 size-5 text-navy" />
        <span>{notice}</span>
      </p>
      <form aria-labelledby="contact-form-title" noValidate onSubmit={preventSubmit} className="mt-8">
        <div className="grid gap-6 md:grid-cols-2">
          <TextField id="contact-name" label={labels.name} autoComplete="name" />
          <TextField id="contact-phone" label={labels.phone} type="tel" dir="ltr" autoComplete="tel" />
          {/* type="text" + inputMode: email keyboard without native type="email" validity checks (REQUIREMENTS §6). */}
          <TextField
            id="contact-email"
            label={labels.email}
            inputMode="email"
            dir="ltr"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            className="md:col-span-2"
          />
          <SelectField
            id="contact-project-type"
            label={labels.projectType}
            options={projectTypes}
            placeholder={choose}
            defaultValue=""
          />
          <SelectField id="contact-city" label={labels.city} options={cities} placeholder={choose} defaultValue="" />
          <TextAreaField id="contact-message" label={labels.message} className="md:col-span-2" />
        </div>
        <div className="mt-8 flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-4">
          <Button type="submit" disabled aria-describedby="contact-form-helper" className="w-full md:w-auto">
            {submitLabel}
          </Button>
          <p id="contact-form-helper" className="text-small text-ink-muted">
            {helper}
          </p>
        </div>
      </form>
    </div>
  )
}
