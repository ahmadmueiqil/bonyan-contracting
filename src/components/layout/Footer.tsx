import { Link } from 'react-router'
import { Container } from '@/components/ui/Container'
import { Icon } from '@/components/ui/Icon'
import { navItems, serviceLabels, servicePath, serviceSlugs } from '@/config/routes'
import { site } from '@/config/site'
import { ui } from '@/data/ui'
import { localizePath } from '@/lib/i18n'
import type { Language } from '@/types'
import { Logo } from './Logo'

interface FooterProps {
  lang: Language
}

const linkClasses = 'inline-flex min-h-11 min-w-11 items-center text-ink underline-offset-4 hover:text-navy hover:underline'
const headingClasses = 'text-small font-semibold text-navy'

/**
 * Light footer (DESIGN_DIRECTION §4.3): brand, page links, service links, placeholder contact
 * details as plain text, and the mandatory disclaimers in the active language (REQUIREMENTS §2).
 */
export function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-border-subtle bg-stone">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link to={localizePath(lang)} aria-label={ui.homeLinkLabel[lang]} className="inline-block rounded-md">
              <Logo />
            </Link>
            <p className="mt-4 max-w-[36ch] text-ink-muted">{ui.footerDescription[lang]}</p>
          </div>

          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages" className={headingClasses}>
              {ui.footerPagesHeading[lang]}
            </h2>
            <ul className="mt-2">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link to={localizePath(lang, item.path)} className={linkClasses}>
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className={headingClasses}>
              {ui.footerServicesHeading[lang]}
            </h2>
            <ul className="mt-2">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link to={localizePath(lang, servicePath(slug))} className={linkClasses}>
                    {serviceLabels[slug][lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={headingClasses}>{ui.footerContactHeading[lang]}</h2>
            {/* Placeholders as plain text: no tel:/mailto: links (REQUIREMENTS §2). */}
            <ul className="mt-4 space-y-3 text-ink">
              <li className="flex items-center gap-3">
                <Icon name="phone" className="size-5 text-accent-strong" />
                <span className="sr-only">{ui.phoneLabel[lang]}</span>
                <span dir="ltr">{site.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mail" className="size-5 text-accent-strong" />
                <span className="sr-only">{ui.emailLabel[lang]}</span>
                <span dir="ltr">{site.contact.email}</span>
              </li>
            </ul>
            <p className="mt-3 text-small text-ink-muted">{ui.sampleContactNote[lang]}</p>
          </div>
        </div>

        <div className="mt-12 space-y-1 border-t border-border-subtle pt-6 text-small text-ink-muted">
          <p>{ui.demoDisclaimer[lang]}</p>
          <p>{ui.imageDisclaimer[lang]}</p>
          <p>{ui.copyright[lang]}</p>
        </div>
      </Container>
    </footer>
  )
}
