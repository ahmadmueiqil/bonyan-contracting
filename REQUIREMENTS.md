# REQUIREMENTS — Bonyan Contracting (demo website)

> Version 2, approved 2026-12-05. Defines **what to build** and the hard constraints. Companion files: `DESIGN_DIRECTION.md` (how it looks and feels), `PROGRESS.md` (status), `CLAUDE.md` (working rules).

## 1. What we are building
A bilingual (Arabic / English) **front-end only** brochure website for **Bonyan Contracting (بنيان للمقاولات)**, a **fictional** Jordanian residential contracting company.
Purpose: a portfolio/demo piece for Ascendra Tech, showing the quality of work offered to real contracting clients.
It must look and read like a real, professional contractor website close to what the market expects. It is a dedicated, complete, polished site, not a generic website builder, CMS, or multi-business platform.

## 2. Hard rules (do not break)
- **Front-end only.** No backend, database, CMS, auth, or payments.
- **Everything is fictional.** Company, people, projects, addresses, phone numbers, and testimonials are invented.
- **Always disclose that it is a demo.** Footer lines, in the active language:
  - AR: `هذا موقع تجريبي لشركة افتراضية. أي تشابه مع شركة حقيقية غير مقصود.`
  - EN: `This is a demo website for a fictional company. Any similarity to a real company is unintentional.`
  - AR: `الصور المستخدمة مولّدة بالذكاء الاصطناعي لأغراض العرض.`
  - EN: `Images are AI-generated concept imagery.`
- **No invented credentials or numbers:** no license numbers, no ISO/other certification badges, no "X projects completed" or "X% growth". The credentials section uses clearly labelled sample placeholders (`Sample — license details would appear here`).
- **Testimonials** only as clearly labelled sample text (`Sample testimonial` / `نموذج رأي عميل`), no real names.
- **No real brand logos, no real people photos, no images copied from other websites.**
- Contact details are obvious placeholders (`+962 7X XXX XXXX`, `info@example.com`) shown as **plain text, not `tel:`/`mailto:` links**.
- **No WhatsApp** buttons, links, or widgets anywhere on the site.
- **No misleading structured data:** no fake ratings, reviews, credentials, business statistics, or fake business address/phone in structured data (see §11).
- **No form data leaves the page or persists:** no network requests, no storage, no logging of submitted values (see §6).

## 3. Business scope
Residential only. Four services (slugs are fixed):
1. **New residential construction** — villas and houses (`new-construction`)
2. **Finishing & interior works** (`finishing`)
3. **Renovation & restoration** (`renovation`)
4. **Engineering supervision** (`supervision`)

## 4. Languages & routing
- `type Language = 'ar' | 'en'`. Arabic is the default.
- URLs carry the language prefix: `/ar/...` and `/en/...`. Every route segment and every entity slug is **identical in both languages** (English, kebab-case). No localized slugs.
- `/` redirects to `/ar`. An unknown language prefix renders the 404 page.
- **Language switching** replaces only the prefix and preserves the current page, query string, and hash. The switcher's `href` must be identical in the prerendered HTML and in the first client render (path only); the query string and hash are added after mount to avoid hydration mismatch.
- `<html lang>` and `dir` are correct **in the prerendered HTML of every page** and are updated on client-side language switches. Arabic = RTL, English = LTR.
- All user-facing text exists in both languages, including `aria-label`, `alt`, skip link, form labels, helper text, and the demo notice.
- **No i18n library.** Content data uses `Localized<T>`; UI strings live in a typed dictionary `src/data/ui.ts` (`{ ar, en }` per key). Missing a language is a compile error.
- **Numerals:** Western digits (0–9) in both languages.
- **Navigation labels, routes and page keys** are defined once in `src/config/routes.ts`.

## 5. Pages
| Page | Route | Content |
|---|---|---|
| Home | `/:lang` | Hero + CTA, trust strip, services overview, featured projects (3), how we work (4–5 steps), sample testimonials, final CTA |
| About | `/:lang/about` | Story, vision & values, leadership team (sample), credentials placeholders |
| Services | `/:lang/services` | List of the 4 services |
| Service detail | `/:lang/services/:slug` | What is included, process, FAQ for that service, CTA |
| Projects | `/:lang/projects` | Grid of 6 sample projects with filter (New build / Finishing / Renovation). The active filter is stored in the query string (`?type=new-build\|finishing\|renovation`) and applied after mount, so it survives language switching and sharing |
| Project detail | `/:lang/projects/:slug` | Scope, challenge, solution, result (text only, no invented numbers), image gallery of 2 images (cover + one detail image), no lightbox |
| FAQ | `/:lang/faq` | 8–10 realistic client questions (duration, quote process, payment stages, warranty, permits, site visits) |
| Contact | `/:lang/contact` | Display-only quote-request form (see §6), placeholder address block, working hours |
| 404 | `/:lang/*` and top-level `404.html` | Friendly page with link home. The top-level `404.html` is **bilingual** (language unknown) and `noindex` |

Global: header (nav, language switcher, "Request a quote" / «اطلب عرض سعر» button), footer (links, placeholders, demo disclaimers), breadcrumbs on every inner page. The CTA label stays "Request a quote" even though the demo form cannot be submitted (owner decision).
- **Placeholder address block:** a static, clearly labelled sample block. **No embedded third-party map.**
- **Breadcrumbs:** visible on every inner page (not Home, not 404), above the H1. They must exactly match the `BreadcrumbList` JSON-LD (§11).

## 6. Contact form
- **Display-only.** The form exists to show the design. Fields are editable; the **submit button is disabled and cannot be clicked**.
- Fields: name, phone, email, project type (select: New construction, Finishing, Renovation, Supervision, Other), city (select: Amman, Irbid, Zarqa, Aqaba, Salt, Madaba, Jerash, Ajloun, Karak, Mafraq, Tafilah, Ma'an), message (textarea).
- **No validation** of any kind: no custom or native constraint validation, no error messages, no error summary, no success state, no "required" markers. No validation library and no validation functions.
- **Data handling:** no submission, no network requests, no `action` attribute, no `localStorage`/`sessionStorage`/cookies/IndexedDB, no `console.*` of values. Entered values are never persisted or logged.
- A **visible bilingual demo notice** near the form and a **visible helper line next to the disabled button** explain that this is a demo form and sending is disabled. They are plain text, not a tooltip (disabled controls are skipped by keyboard focus).
- Every field has a visible `<label>`.
- No WhatsApp button or link anywhere.

## 7. Tech stack & dependencies
- **Vite + React + TypeScript (strict).** `.tsx` for components, `.ts` for logic, config, and data. No JavaScript in application code.
  - Exception: build-time scripts in `scripts/` may be plain `.mjs` (image optimization, sitemap/robots/headers generation).
  - Avoid `any` and `@ts-ignore`. Where technically unavoidable, use `@ts-expect-error` (or a typed assertion) with a one-line reason, and log it in `PROGRESS.md` → Decisions log.
- React Router for routing (the package matching the installed major version).
- **Tailwind CSS v4** via `@tailwindcss/vite`, primary styling solution. Small custom CSS in `src/styles/index.css` only where utilities are not clean (tokens in `@theme`, font imports, reveal keyframes). No CSS Modules, no other styling framework.
- Fonts via `@fontsource` (self-hosted): Cairo (Arabic), Inter (English).
- Path alias `@/` → `src/`.
- ESLint with the Vite template defaults. Scripts: `dev`, `build`, `preview`, `typecheck`, `lint`, `optimize-images`.
- Node: pin a version compatible with the installed Vite via `.node-version`.
- **Dependency whitelist** (anything else needs a written justification in `PROGRESS.md` and the owner's approval before use):
  - Runtime: `react`, `react-dom`, React Router, `@fontsource/cairo`, `@fontsource/inter`.
  - Build/dev: `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, ESLint and the Vite-template ESLint plugins, `@types/*` for React, `sharp` (scripts only).
  - Prerender: **at most one** solution, chosen in the M0 spike (see §10).
- Hosting: **Cloudflare Pages free plan**, static output only. No Functions/Workers.

## 8. Architecture
```
src/
  main.tsx  router.tsx
  config/      site.ts  routes.ts
  types/       index.ts            # Language, Localized<T>, Service, Project, ...
  data/        ui.ts services.ts projects.ts faq.ts testimonials.ts team.ts process.ts
  generated/   images.ts           # generated by scripts/optimize-images.mjs, committed, do not edit
  hooks/       useLanguage.ts
  lib/         i18n.ts  seo.ts
  components/
    ui/        # generic, reusable
    layout/    # Header, MobileNav, LanguageSwitcher, Footer, SkipLink, Layout, Seo, Breadcrumbs
    sections/  # construction-specific compositions
  pages/       Home About Services ServiceDetail Projects ProjectDetail Faq Contact NotFound
  styles/      index.css
public/        images/ (generated, committed)  favicon  og-default.jpg  _redirects
images-src/    originals (git-ignored, kept by the owner)
scripts/       optimize-images.mjs  postbuild.mjs (robots.txt, sitemap.xml, _headers)
```
**Layer rules**
- `types/`: imports nothing from the app.
- `lib/`: pure functions, no React. May import `types/` and `config/`.
- `hooks/`: may import `lib/`, `config/`, `types/`.
- `components/ui/`: **generic and reusable.** Props only. No imports from `data/`, `config/`, `pages/`, `layout/`, or `sections/`. No construction-specific words. All text (labels, aria-labels) arrives via props.
- `components/layout/`: may use `config/`, `hooks/`, `data/ui.ts`.
- `components/sections/`: construction-specific. **Receive content as props**; may import types and `ui/`; do not import `data/` directly.
- `pages/`: the only place (besides `layout/`) that imports content from `data/`; they compose sections and pass data down.
- Named exports, one component per file, no barrel files, no premature abstractions. No "generic builder" patterns (no config-driven page renderers, no theming engines).

**Core types** (in `types/index.ts`): `Language`, `Localized<T = string>`, `Service`, `Project`, `ProjectType`, `Testimonial`, `FaqItem`, `NavItem`, `TeamMember`, `ProcessStep`, `SiteConfig`, `PageMeta`.

## 9. Design system
Visual direction, page layouts and component looks are defined in `DESIGN_DIRECTION.md`. Tokens are defined in `@theme` (Tailwind v4). The brand palette is unchanged; one text-safe accent variant and a few functional tokens are added.
**Light theme only:** pages are white and stone; navy appears in at most one closing band per page; no dark mode.

**Colors**
| Token | Value | Use |
|---|---|---|
| `navy` | `#0F2A43` | Primary brand, headings, closing band (max one per page) |
| `accent` | `#C8963E` | Buttons, highlights, decoration, text **on navy** only |
| `accent-strong` | `#8A5E14` | Gold-colored text/links on white or stone |
| `stone` | `#F5F3EF` | Page/section background |
| `ink` | `#1A1A1A` | Body text |
| `ink-muted` | `#4B5563` | Secondary text |
| `border-strong` | `#6B7280` | Form-field borders (≥3:1) |
| `border-subtle` | `#E3DED5` | Hairline dividers and card outlines (decorative) |
| `error` / `success` | `#B3261E` / `#1E6B3A` | Reserved; unused while the form has no validation |
| `white` | `#FFFFFF` | Cards, text on navy |

Verified contrast: navy on white 14.66; accent-strong on white 5.69 / on stone 5.13; navy text on accent 5.51; accent on navy 5.51; ink-muted on white 7.56 / on stone 6.82; error 6.54 / 5.90; success 6.52 / 5.89.
**Rules:** `accent` is never used as text on white/stone (2.66 / 2.40) and white text is never placed on `accent` (2.66). Use navy text on accent, or `accent-strong` for gold text on light backgrounds.

**Typography**
- Arabic: Cairo. English: Inter. Subsets `arabic` and `latin` only; max three weights per family (400, 600, 700); `font-display: swap`.
- Scale (fluid with `clamp`): display (hero), h1, h2, h3, body 16px minimum, small 14px.
- Line height: Arabic body 1.8, headings 1.35. English body 1.6, headings 1.2.

**Layout & spacing**
- Tailwind default spacing scale. Section vertical padding `py-16 md:py-24`.
- Container: max width 1200px, gutters `px-4 sm:px-6 lg:px-8`.
- Breakpoints: Tailwind defaults. Mobile-first. Verified at 360, 768, 1280, 1920px.

**Components**
- Buttons: primary (accent bg, navy text), secondary (navy bg, white text), outline (navy), on-dark (white). Min height 44px, visible focus, disabled state.
- Cards: white background, 1px subtle border, radius 12px, padding `p-6`, subtle hover elevation only with `motion-safe:`.
- Form elements: label above field, min height 44px, `border-strong` border.
- Focus: `:focus-visible` 2px outline with 2px offset, navy on light backgrounds, accent on navy backgrounds.
- Motion: opacity/transform only, ≤300ms, CSS + IntersectionObserver, no animation library, no parallax, no autoplay carousels. All motion disabled under `prefers-reduced-motion` (`motion-reduce:`).
- **Direction:** use logical utilities only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `border-s`). Physical utilities (`ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`) are forbidden. Directional icons flip with `rtl:`.
- Logo: simple wordmark (AR + EN) as SVG created in the project.

## 10. Images, performance & prerendering
**Images**
- AI-generated, supplied by the owner from `IMAGE_PROMPTS.md`. Originals live in `images-src/` (git-ignored).
- `npm run optimize-images` (sharp, `.mjs`) generates `public/images/<name>-480.webp`, `-960.webp`, `-1600.webp`, `public/og-default.jpg` (1200×630, cropped from the hero), and `src/generated/images.ts` (available names + intrinsic width/height). Generated outputs are committed so the Cloudflare build never needs sharp or originals.
- **Never upscale:** a variant wider than the source image is skipped, and the source width becomes the largest variant (delivered sources are 1448px wide for 4:3 images and 1672px for 16:9 images).
- `ResponsiveImage` builds `srcset`/`sizes` from the base name, always sets `width`/`height` (from the manifest) to prevent layout shift, and renders a neutral placeholder block when the name is missing from the manifest.
- Hero image: no lazy loading, `fetchpriority="high"`, preloaded in the prerendered `<head>`. All other images: `loading="lazy"`, `decoding="async"`. Every image has bilingual `alt`.

**Performance**
- Route-level code splitting (`React.lazy`) for all pages except Home.
- No unnecessary JavaScript or dependencies. Fonts per §9.
- Lighthouse mobile targets in §13.

**Prerendering (M0 spike, time-boxed)**
- Goal: build-time static HTML for every route (about 33 files: 16 per language + `404.html`), compatible with Cloudflare Pages free hosting.
- Candidates: (a) a maintained Vite SSG library for React Router; (b) a small custom build script using `react-dom/server` and React Router's static APIs. Prefer (b) if (a) adds heavy dependencies or fragility. Max two approaches attempted.
- Spike passes only if ALL are true:
  1. Raw HTML of each page contains its own `<title>`, meta description, canonical, `hreflang` alternates, Open Graph tags, JSON-LD, and correct `<html lang dir>`.
  2. The client hydrates with no console errors or hydration warnings.
  3. Language switching and refresh on deep links work on a real Cloudflare Pages deployment, and `/` reaches `/ar` (prefer a static `_redirects` rule; client redirect as fallback).
  4. A single trailing-slash convention is chosen to match what Pages serves without redirect loops; canonical, hreflang, sitemap, and internal links all use it.
  5. Build output stays within Pages free limits (≪20,000 files, each file <25 MiB) and uses no Functions.
  6. Browser-only APIs are never touched during render (use effects).
- If the spike fails or proves disproportionately complex: stop, record why in the Decisions log, and fall back to SPA mode (React 19 native `<title>`/`<meta>`, SPA fallback, no `404.html`). Social-preview (OG) limitations are then documented.

## 11. SEO
- Per page, in the active language: `<title>`, meta description, canonical (self-referencing), `hreflang` for `ar`, `en`, and `x-default` (→ `/ar`), Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` absolute URL to `og-default.jpg`, `og:site_name`, `og:locale` + alternate).
- `siteUrl` comes from env `VITE_SITE_URL` (placeholder in `.env.example`; real URL set in Cloudflare Pages before deploy). Canonical, hreflang, OG URLs, and sitemap use it.
- **Indexing control:** `allowIndexing` defaults to **false**. Source of truth: env `VITE_ALLOW_INDEXING` (anything other than `true` = false), exposed through `config/site.ts` and read by `scripts/postbuild.mjs`.
  - When **false**: every page has `<meta name="robots" content="noindex, nofollow">`; `_headers` adds `X-Robots-Tag: noindex, nofollow`; `robots.txt` does **not** disallow crawling (so the directive is readable) and has no `Sitemap` line; `sitemap.xml` is not emitted.
  - When **true**: `index, follow`; `robots.txt` references the sitemap; `sitemap.xml` lists every URL with `hreflang` alternates.
- **Structured data (JSON-LD):** only `WebSite` (name, url, inLanguage) and `BreadcrumbList` on inner pages. Never `Organization`/`LocalBusiness` with address or phone, `Review`, `AggregateRating`, `Offer`, or `FAQPage`.

## 12. Accessibility
- Semantic HTML: one `<h1>` per page, landmark elements (`header`, `nav`, `main`, `footer`), logical heading order.
- Skip link as the first focusable element.
- Full keyboard operability and visible focus on every interactive element.
- Mobile navigation is a non-modal disclosure: toggle button with `aria-expanded`/`aria-controls`, closes on Esc and on link click, returns focus to the toggle (no focus trap).
- Language switcher: real links, the link text carries its own `lang` ("English", "العربية").
- FAQ uses native `<details>/<summary>`.
- Project filter: buttons with `aria-pressed`.
- Client-side navigation: after a route change, move focus to the page `<h1>` (not on first load).
- Form: visible labels; the disabled-submit explanation is visible text (§6). Contrast per §9. Touch targets ≥44px.
- Breadcrumbs: `<nav>` with an ordered list and `aria-current="page"` on the current item.
- `prefers-reduced-motion` respected (§9).

## 13. Acceptance criteria
- `npm run typecheck` passes with zero errors under strict mode; no `any`/`@ts-ignore` except documented exceptions; `npm run lint` clean; `npm run build` passes clean.
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. **SEO is measured on a build with `VITE_ALLOW_INDEXING=true`** (Lighthouse penalizes `noindex`); the production default remains noindex.
- Both languages complete: no untranslated or hard-coded user-facing strings in components; no RTL layout breakage; no physical-direction utilities (checked by grep).
- Per-page SEO metadata verified in the raw built HTML in both indexing modes (§11).
- Dependencies match the whitelist (§7).
- No WhatsApp elements anywhere; the contact form has no validation and no submission, and its submit button is disabled.
- Keyboard-only walkthrough and a screen-reader spot check of Home, Services, Contact.
- Deployed and working on a Cloudflare Pages URL: all routes, language switch with query/hash preserved, deep-link refresh, 404 page.

## 14. Out of scope
Blog, CMS, admin panel, user accounts, online payments, real form submission, live chat, analytics integration, commercial/industrial projects, multi-city landing pages, any backend (Spring Boot or otherwise).
Also out of scope: WhatsApp buttons or links, form validation or submission, lightbox or carousels, dark mode, i18n libraries, form libraries, animation libraries, component libraries, CSS Modules or other styling frameworks, localized URL slugs, third-party map embeds, Storybook or style-guide pages, test frameworks for v1 (verification is typecheck + lint + build + Lighthouse + manual QA), and any dependency outside the §7 whitelist without approval.
