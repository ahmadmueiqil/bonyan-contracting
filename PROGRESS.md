# PROGRESS — Bonyan Contracting

Legend: ⬜ not started · 🔄 in progress · ✅ done · ⛔ blocked

Last updated: 2026-12-05 (planning complete, no code yet)

## Current status
Planning is complete. `REQUIREMENTS.md` (v2), `DESIGN_DIRECTION.md`, `CLAUDE.md`, `IMAGE_PROMPTS.md` and this file are approved. The image set is generated and accepted (19 files). No code has been written.

## Next step
M0 — scaffold the project and run the prerender spike. Do M0 only, then stop and report.

## Milestones
### M0 — Setup
- ⬜ Scaffold Vite + React + TypeScript (strict), `@/` alias, `.node-version`, scripts (`dev`, `build`, `preview`, `typecheck`, `lint`, `optimize-images`)
- ⬜ Tailwind CSS v4 via `@tailwindcss/vite`; tokens in `@theme` per REQUIREMENTS §9 and DESIGN_DIRECTION §2
- ⬜ Fonts (Cairo, Inter) via `@fontsource`: `arabic` + `latin` subsets, weights 400/600/700
- ⬜ `src/types/index.ts`, `src/config/site.ts`, `src/config/routes.ts`, `src/data/ui.ts` (skeleton)
- ⬜ React Router with `/:lang` routes; `/` → `/ar`; language switch preserving path, query, and hash
- ⬜ `<html lang dir>` handling and `src/lib/i18n.ts`
- ⬜ **Prerender spike (time-boxed):** pass conditions in REQUIREMENTS §10; record the result in the Decisions log
- ⬜ `.env.example` (`VITE_SITE_URL`, `VITE_ALLOW_INDEXING`); `.gitignore` includes `images-src/`

### M1 — Layout and shared UI
- ⬜ Header (sticky; nav, language switcher, "Request a quote" button) and mobile navigation (non-modal disclosure)
- ⬜ Footer (placeholders, mandatory disclaimers in the active language)
- ⬜ SkipLink, Breadcrumbs, logo wordmark SVG, inline SVG icon set
- ⬜ `ui/` components: Button, Container, Section heading, form field styles, ResponsiveImage with placeholder

### M2 — Home
- ⬜ Hero (split, edge-bleeding image) + CTA
- ⬜ Trust strip
- ⬜ Services overview (hairline list)
- ⬜ Featured projects (asymmetric grid)
- ⬜ How we work
- ⬜ Sample testimonials (labelled)
- ⬜ Closing CtaBand (navy, image-backed)

### M3 — Services
- ⬜ Services page (alternating feature rows)
- ⬜ Service detail template + 4 services content (AR/EN)

### M4 — Projects
- ⬜ Projects grid + filter chips (`?type=`)
- ⬜ Project detail template + 6 projects content (AR/EN), two-image gallery, no lightbox

### M5 — About & FAQ
- ⬜ About page (story, values, team sample, credentials placeholders)
- ⬜ FAQ page (8–10 questions, AR/EN) with sticky aside

### M6 — Contact
- ⬜ Contact page: **display-only form** (editable fields, disabled submit, no validation, no submission, no storage), visible demo notice and helper line
- ⬜ Placeholder address block (static, no embedded map), working hours

### M7 — Images
- ✅ Owner generated the image set (19 PNG files)
- ✅ `about` regenerated on 2026-12-05 (the first version duplicated `service-construction`); no further regeneration needed
- ⬜ Place originals in `images-src/` (git-ignored)
- ⬜ `optimize-images` script: WebP variants (no upscaling), `og-default.jpg`, `src/generated/images.ts`
- ⬜ Wire images into data files with bilingual alt text

### M8 — Polish & QA
- ⬜ SEO: titles, meta, canonical, hreflang, OG, JSON-LD, robots.txt, sitemap.xml, `_headers`; verified in both indexing modes
- ⬜ Accessibility pass (REQUIREMENTS §12)
- ⬜ Responsive check (360 / 768 / 1280 / 1920) and RTL check
- ⬜ Page-by-page conformance review against DESIGN_DIRECTION.md
- ⬜ Greps: no physical-direction utilities, no hard-coded user-facing strings, no `any`/`@ts-ignore`; dependencies match the whitelist
- ⬜ Lighthouse targets met (REQUIREMENTS §13; SEO measured with indexing enabled)

### M9 — Deploy
- ⬜ Deploy to Cloudflare Pages (build `npm run build`, output `dist`; set `VITE_SITE_URL`)
- ⬜ Verify routes, language switch with query/hash, deep-link refresh, 404 page in production
- ⬜ Add live link to the Ascendra Tech portfolio

## Decisions log
- 2026-12-05: Prerendering: static prerender with a time-boxed M0 spike; fall back to SPA mode if the spike fails.
- 2026-12-05: Indexing is off by default (`VITE_ALLOW_INDEXING`); SEO infrastructure is still fully built.
- 2026-12-05: Identical slugs in both languages; language switch preserves page, query, and hash.
- 2026-12-05: No i18n library, no form library. Build scripts may be `.mjs`. TypeScript strict; no `any`/`@ts-ignore` except documented exceptions.
- 2026-12-05: No WhatsApp anywhere. The contact form is display-only (disabled submit, no validation, no submission, no storage); this supersedes the earlier "typed validation" decision.
- 2026-12-05: CTA label stays "Request a quote" / «اطلب عرض سعر».
- 2026-12-05: Light theme; navy only in one closing band per page (Home, Service detail); header and footer are light.
- 2026-12-05: Added `border-subtle` `#E3DED5`. No "required" markers. No Ascendra Tech credit line in the footer.
- 2026-12-05: Two images per project (cover + detail), no repeats, no lightbox.
- 2026-12-05: Owner-approved image exceptions: `service-supervision` (two site workers, one face partly visible, company logo on vests) and `project-5-cover` (small house number). Accepted as delivered.

## Open issues
- None. Missing images never block the build: `ResponsiveImage` shows a placeholder until a file exists.
