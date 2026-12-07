import { useLocation } from 'react-router'
import { ButtonLink } from '@/components/ui/ButtonLink'
import type { ButtonVariant } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextLink } from '@/components/ui/TextLink'
import { navItems, pagePaths } from '@/config/routes'
import { pageText, ui } from '@/data/ui'
import { Seo } from '@/components/layout/Seo'
import { getDirection, getLanguageFromPath, localizePath } from '@/lib/i18n'
import type { Language, NavItem } from '@/types'

const navLabel = (key: NavItem['key'], lang: Language) => navItems.find((item) => item.key === key)?.label[lang] ?? ''

/** Large "404" numerals: navy, Display scale, weight 600 (DESIGN_DIRECTION §3.9). */
function Numerals() {
  return <p className="text-display font-semibold leading-none text-navy">404</p>
}

interface NotFoundBlockProps {
  lang: Language
  level: 'h1' | 'h2'
  /** Home button style: gold primary, except the English block of the bilingual page (owner decision, M8). */
  homeVariant: ButtonVariant
}

/** H1, one short line, Home + Projects buttons, then a short row of text links (§3.9). */
function NotFoundBlock({ lang, level, homeVariant }: NotFoundBlockProps) {
  const text = pageText.notFound
  return (
    <>
      <SectionHeading level={level} align="center" title={text.title[lang]} lead={text.description[lang]} className="mt-6" />
      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <ButtonLink to={localizePath(lang)} variant={homeVariant}>
          {ui.backHome[lang]}
        </ButtonLink>
        <ButtonLink to={localizePath(lang, pagePaths.projects)} variant="outline">
          {navLabel('projects', lang)}
        </ButtonLink>
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1">
        {(['about', 'services', 'contact'] as const).map((key) => (
          <li key={key}>
            <TextLink to={localizePath(lang, pagePaths[key])}>{navLabel(key, lang)}</TextLink>
          </li>
        ))}
      </ul>
    </>
  )
}

/**
 * 404 (DESIGN_DIRECTION §3.9): purely typographic, centered column on white. Inside a language
 * prefix it renders in that language; without a valid prefix (top-level 404.html, unknown
 * language) it is bilingual (REQUIREMENTS §5): the numerals once, then an Arabic block (H1, gold
 * Home button) and an English block (H2, outlined Home button), so only one gold button shows.
 */
export function NotFound() {
  const { pathname } = useLocation()
  const lang = getLanguageFromPath(pathname)
  const text = pageText.notFound

  if (lang) {
    return (
      <>
        <Seo
          lang={lang}
          meta={{
            title: text.title[lang],
            description: text.description[lang],
            path: null,
            breadcrumbs: [],
            noindex: true,
          }}
        />
        <Container className="py-20 text-center md:py-32">
          <Numerals />
          <NotFoundBlock lang={lang} level="h1" homeVariant="primary" />
        </Container>
      </>
    )
  }

  const languages: Language[] = ['ar', 'en']
  return (
    <main id="main" className="mx-auto max-w-page px-4 py-20 text-center sm:px-6 md:py-32 lg:px-8">
      <Seo
        lang={null}
        meta={{
          title: `${text.title.ar} | ${text.title.en}`,
          description: `${text.description.ar} ${text.description.en}`,
          path: null,
          breadcrumbs: [],
          noindex: true,
        }}
      />
      <Numerals />
      {languages.map((l, index) => (
        <section
          key={l}
          lang={l}
          dir={getDirection(l)}
          // The document is RTL, so the icons' `rtl:` mirroring also matches inside the LTR block;
          // undo it there so the English arrows point forward (right).
          className={index > 0 ? 'mt-12 border-t border-border-subtle pt-12 [&_svg]:scale-x-100' : undefined}
        >
          {/* One <h1> per page: the Arabic block holds it, the English block uses <h2>. */}
          <NotFoundBlock lang={l} level={index === 0 ? 'h1' : 'h2'} homeVariant={index === 0 ? 'primary' : 'outline'} />
        </section>
      ))}
    </main>
  )
}
