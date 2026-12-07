# DESIGN DIRECTION — Bonyan Contracting (demo website)

Visual reference for Claude Code. It describes how the site should **look and feel**. It does not change scope: what to build is defined in `REQUIREMENTS.md`; where there is a conflict, see §0 and ask before implementing the conflicting part.
File names, component names and folder structure follow `REQUIREMENTS.md` §8. Names used below (e.g. "CtaBand") are descriptive, not binding.

---

## 0. Document status, baseline and conflicts

### 0.1 Baseline
- Built on `REQUIREMENTS.md` **v2 (approved 2026-12-05)**. If `REQUIREMENTS.md` changes, this file must be reconciled.
- "Gold" in this file means the `accent` token (`#C8963E`). Use token names in code, never raw hex values.

### 0.2 Conflicts found and resolved (owner decisions, 2026-12-05)
| # | Conflict | Resolution |
|---|---|---|
| C1 | WhatsApp: brief said none; earlier requirements had a floating and a contact-page button | **No WhatsApp anywhere.** `REQUIREMENTS.md` updated. |
| C2 | Contact form: brief said display-only; earlier requirements had validation, error summary and success state | **Display-only:** editable fields, disabled submit, no validation, no submission, no storage. This reverses the earlier validation decision. `REQUIREMENTS.md` §6 rewritten. |
| C3 | "Request a quote" CTAs lead to a form that cannot be submitted | **Keep** "Request a quote" / «اطلب عرض سعر» (owner decision). |
| C4 | Light theme vs navy "dark sections" | **Navy limited to one closing band per page** (Home and Service detail); header and footer stay light. `REQUIREMENTS.md` §9 updated. *Updated 2026-12-06 by D9: every closing CTA section is now an image-backed navy band; still at most one per page.* |
| C5 | Missing subtle border token | **`border-subtle` `#E3DED5` added.** |
| C6 | Breadcrumbs not defined in requirements | **Added** to `REQUIREMENTS.md` §5, §8, §12. |
| C7 | Gallery needs more images than the prompt set provides | **Two images per project** (cover + detail), no repeats, no lightbox. |
| C8 | Image save path outdated in `IMAGE_PROMPTS.md` | **`images-src/` for originals;** `IMAGE_PROMPTS.md` updated. |

**Open conflicts: none.** If you find a new conflict between this file and `REQUIREMENTS.md`, stop and ask before implementing the affected part.

---

## 1. Overall visual direction

**Modern Premium Residential Construction.** Calm, confident, architectural. The site should feel like a boutique residential builder's studio, not a generic contractor template.

- **Light theme only.** Pages are white and stone. No dark mode, no `prefers-color-scheme` handling, no toggle.
- **Photography leads.** Large, well-composed architectural images carry the premium feel. Text is restrained and well-spaced.
- **Generous, deliberate white space.** Sections breathe; content uses clear columns and hairline dividers instead of boxes everywhere.
- **Editorial rather than template.** Asymmetric splits (5/7, 7/5), numbered sequences, hairline rules, large type for key statements. Avoid the stock pattern of "hero, row of three icon cards, row of three cards, testimonial carousel".
- **Quiet use of gold.** Gold is a punctuation mark, not a theme (see §8).
- **Credible honesty.** The demo disclosures are part of the design (footer, sample labels, placeholder boxes), styled neatly and never hidden.

Tone words: *solid, calm, precise, warm, uncluttered.*

---

## 2. Design system (visual application)

### 2.1 Color tokens (use token names)
Approved palette from `REQUIREMENTS` (unchanged):

| Token | Value | Role |
|---|---|---|
| `navy` | `#0F2A43` | Headings, primary text on light, logo, closing bands, selected states |
| `accent` ("gold") | `#C8963E` | Primary button fill, thin highlights, small icon accents, text **on navy only** |
| `accent-strong` | `#8A5E14` | Gold-coloured **text** on white/stone (eyebrows, numerals, links) |
| `stone` | `#F5F3EF` | Alternate section background, footer, panels |
| `ink` | `#1A1A1A` | Body text |
| `ink-muted` | `#4B5563` | Secondary text, captions, breadcrumbs |
| `border-strong` | `#6B7280` | Form-field borders, placeholder-box dashed borders |
| `error` / `success` | `#B3261E` / `#1E6B3A` | Form states (currently unused, see C2) |
| `white` | `#FFFFFF` | Page background, cards, text on navy |

**Approved (D2):** `border-subtle` = `#E3DED5`, a hairline for dividers and card outlines (decorative; not relied on for meaning).

**Pairing rules (verified contrast):**
- Navy on white 14.66; navy on stone 13.23; ink on stone 15.70.
- Navy text on `accent` 5.51 (primary button). **Never white text on `accent` (2.66).**
- `accent` as text on navy 5.51 (OK). **Never `accent` as text on white/stone (2.66 / 2.40).** Use `accent-strong` (5.69 / 5.13).
- Secondary text on white/stone: `ink-muted` (7.56 / 6.82).
- Text on navy: `white`, or white at no less than 80% opacity (about 9.8:1).

### 2.2 Where colors go
- **Page backgrounds:** white and stone alternate to create section rhythm. Default order: white, stone, white, stone. Never two adjacent sections with the same background unless separated by a hairline.
- **Navy:** text, logo, and **at most one navy band per page**: the page's closing CTA section (CtaBand on Home and Service detail, CtaStrip on About, Services, Projects, Project detail; see §3.10 and D9). Every closing band is image-backed (`cta-bg` under the flat navy scrim). The header and footer stay light. This is the working interpretation of "light theme" (D1, updated by D9).
- **Gold (`accent`):** primary button fills, 1px/2px active-nav underline, small icon accents, the closing CtaBand's button. Gold-coloured text on light backgrounds is always `accent-strong`.
- **Headings:** `navy`. **Body:** `ink`. **Captions/meta:** `ink-muted`.
- **No gradients**, except a flat navy scrim over the closing-band image (see §3.1).

### 2.3 Typography
- Arabic: **Cairo**. English: **Inter**. Subsets `arabic` and `latin`; weights 400, 600, 700 only.
- Fluid scale (`clamp`), minimum body 16px, nothing below 14px:

| Style | Size (mobile → desktop) | Weight | Notes |
|---|---|---|---|
| Display (hero only) | 2.5rem → 4rem | 700 | One per site (Home hero) |
| H1 | 2rem → 3rem | 700 | One per page |
| H2 | 1.75rem → 2.5rem | 700 | Section titles |
| H3 | 1.25rem → 1.5rem | 600 | Card/row titles |
| H4 | 1.125rem | 600 | FAQ questions, sub-heads |
| Lead | 1.125rem → 1.25rem | 400 | Intro paragraphs, `ink-muted`, max 60ch |
| Body | 1rem | 400 | `ink`, max 68ch |
| Small / meta | 0.875rem | 400/600 | Captions, breadcrumbs, footer legal |

- Line height: Arabic body 1.8, headings 1.35. English body 1.6, headings 1.2 with slight negative tracking (-0.01em) on H1/Display.
- **Eyebrows** (small label above a heading): 0.875rem, weight 600, `accent-strong`. English: uppercase, +0.08em tracking. **Arabic: no uppercase and no letter-spacing** (never track Arabic).
- **No italics** (Arabic has none; do not synthesize). Use weight or `ink-muted` for emphasis.
- Numerals: Western digits (0–9) in both languages. Large numerals (01–05) are a recurring visual device (process, services list, values).

### 2.4 Layout, spacing, shape
- Container 1200px max, gutters `px-4 sm:px-6 lg:px-8`. 12-column grid on `lg+`.
- Section padding `py-16 md:py-24`. Vertical rhythm inside sections: 8-point scale.
- Radius: buttons 6px; cards and image frames 12px; form fields 6px.
- Shadows: none by default. Hover elevation only, soft and navy-tinted, via `motion-safe:`.
- Dividers: 1px `border-subtle` hairlines. Prefer hairlines to boxes.
- Icons: one consistent **line style** (1.5px stroke, 24px grid, round joins), drawn as inline SVG in the project (no icon library, per dependency whitelist). Keep the set small (arrow, chevron, menu, close, check, plus/minus, pin, phone, mail, clock, info, plus four trust-strip icons). Directional icons flip in RTL.

### 2.5 Buttons
| Variant | Look | Use |
|---|---|---|
| Primary | `accent` fill, `navy` text, 6px radius, weight 600 | One primary action per viewport |
| Secondary | `navy` fill, `white` text | Alternative strong action; header "Request a quote" CTA, desktop and mobile menu (D8) |
| Outline | 1px `navy` border, `navy` text, transparent | Secondary actions on light |
| On-dark | 1px `white` border, `white` text | Secondary action on navy band |
| Text link | `navy` text, underline on hover, trailing arrow (flips in RTL) | Inline "view all", "read more" |

Min height 44px (48px for hero/band CTAs), horizontal padding 24px, optional trailing arrow icon. Hover: subtle lift (`translateY(-1px)`) and slight darkening (`brightness-95`), motion-safe only. Focus: 2px outline, 2px offset, navy on light, `accent` on navy. **Disabled** (contact form only): `stone` fill, `ink-muted` text, `border-subtle` border, `cursor-not-allowed`, no hover effect.

### 2.6 Cards and panels (use sparingly)
- Card: `white` on stone sections or `stone` on white sections, 12px radius, 1px `border-subtle`, padding `p-6` (`p-8` on lg). No heavy shadows.
- Prefer **photo-led tiles** (image, then caption below) and **hairline lists** over boxed cards. Boxed cards are reserved for: sample testimonials, team tiles, contact info panel, the form, FAQ aside.

### 2.7 Form elements
Label above field (14px, weight 600, `navy`), field min height 48px, 6px radius, 1px `border-strong`, `white` fill, 16px text (prevents iOS zoom), placeholder `ink-muted`. Focus: 2px navy outline plus offset. Select uses the native control, restyled with a custom chevron (flips in RTL). Textarea min 6 rows.

---

## 3. Page-by-page visual direction

Every page: light header at top, light footer at bottom. Inner pages begin with a **page header**: breadcrumbs, eyebrow (optional), H1, lead paragraph, on white, `py-12 md:py-16`, followed by a hairline.

### 3.1 Home — *signature: split hero + editorial services list + one image-backed band*
1. **Hero (white).** Split layout. Text column (5/12, at the reading start) with Display headline, lead, and two CTAs (primary + outline). Image column (7/12) with the `hero` image, 12px radius on the inner corners, **bleeding to the viewport edge** on desktop. Min height `min(85vh, 720px)`. Hero image: eager-loaded, high priority.
2. **Trust strip (white, hairlines top and bottom).** Four short process-promise items in a row (icon + 2–4 words each). No numbers, no stats, no badges. Content comes from data.
3. **Services overview (stone).** Heading block at the start (5/12, sticky on desktop: eyebrow, H2, short paragraph, text link "All services"). At the end (7/12): a **hairline list** of the 4 services: number (01–04), H3 title, one-line summary, trailing arrow. **No photos, no cards** here; this keeps it distinct from the Services page.
4. **Featured projects (white).** Heading row (H2 + "All projects" link). Asymmetric grid: one large tile (7/12, 3:2) and two stacked tiles (5/12). Photo-led tiles with captions below (type tag, title, sample city).
5. **How we work (stone).** Heading + 4–5 steps in a horizontal sequence connected by a 1px hairline. Each step: large numeral in `accent-strong` (Display-scale, weight 600), H3, 2-line description.
6. **Sample testimonials (white).** One large pull-quote (H3-scale, start-aligned, 7/12) with two smaller quotes stacked beside it (5/12). Each marked "Sample testimonial". No stars, no ratings, no photos.
7. **Closing CtaBand (navy, image-backed).** `cta-bg` image under a flat navy scrim (about 75% opacity, enough to keep text above 9:1), H2 in `white`, one lead line, primary button + on-dark button. This is the page's single navy band.

CTA placements: hero (primary), band (primary). Header button always present (secondary/navy, D8), so the hero primary is the only gold-filled button in the first viewport.

### 3.2 About — *signature: editorial opening with a wide image, numbered values, honest placeholder credentials*
1. Page header (breadcrumb, H1, lead).
2. **Wide image** (`about`, 16:9 crop, full container width, 12px radius), directly below the header.
3. **Story (white).** Two columns: sticky eyebrow + H2 at the start (4/12), 2–3 paragraphs at the end (8/12). Optionally one pull sentence at H3 scale.
4. **Values (stone).** 4 values in a 2×2 grid separated by hairlines (not boxed): numeral, H3, short line.
5. **Leadership team, sample (white).** 3–4 tiles. **No portraits** (no faces): each tile is a square `stone` block with large initials in `navy` (Display-scale, weight 600), name, role, small "Sample" tag.
6. **Credentials, sample (stone).** A row of 4 placeholder boxes with **dashed `border-strong` borders**, an icon, and the label "Sample — license details would appear here". The dashed style signals honestly that these are placeholders. No real badges or certification marks.
7. **CtaStrip** (compact, image-backed navy; D9).

### 3.3 Services — *signature: alternating feature rows*
1. Page header.
2. **Four feature rows**, alternating image side (image 6/12, text 6/12; sides mirror in RTL while text always starts at the reading start). Each row: service image (4:3), numeral, H2, 2-sentence summary, 3 included-items with check icons, text link "Learn more". Row spacing `py-12 md:py-16`, hairline between rows. Backgrounds alternate white/stone per row.
3. **CtaStrip** (compact, image-backed navy; D9).

### 3.4 Service detail — *signature: full-width banner image + second navy band*
1. Breadcrumb, then a **banner image** (16:9, full container width) at the top, then title block below it (eyebrow = service number, H1, lead) in a 7/5 split with a small "At a glance" list (3 facts, `ink-muted`) at the end column.
2. **What's included (stone).** Two-column checklist with hairlines (check icon, text).
3. **How we deliver this service (white).** Vertical numbered timeline (4 steps, hairline spine at the reading start, large numerals).
4. **Service FAQ (stone).** 3–4 native `<details>` rows, narrow column (max 768px, centered).
5. **Closing CtaBand (navy, image-backed; D9).** `cta-bg` under the same flat navy scrim as Home, H2 specific to the service, primary button. This is the page's single navy band.

### 3.5 Projects — *signature: photo-led grid with filter chips*
1. Page header, then **filter chips** row directly below (All / New build / Finishing / Renovation): pill-shaped, 44px high, outline when idle, `navy` fill with `white` text when selected, `aria-pressed`. Selected state must not rely on color alone (also a check icon or weight change).
2. **Grid (white).** 6 photo-led tiles, 3:2 crops, **3 columns on lg+, 2 on md, 1 on mobile**. Below each image: type tag (14px, `accent-strong`), H3 title, sample city (`ink-muted`). Hover: image scale 1.03 and title underline (motion-safe). No card borders, no shadows.
3. **CtaStrip** (compact, image-backed navy; D9).

### 3.6 Project detail — *signature: facts bar + editorial narrative + two-up gallery*
1. Breadcrumb, H1, one-line summary.
2. **Facts bar:** hairline-bordered row of 3 facts as a definition list (Type, Location (sample city), Scope). 
3. **Cover image** (16:9, full container width).
4. **Narrative (white).** Two columns: at the start, sticky small "Project summary" in `ink-muted`; at the end, three blocks with H3: **Challenge, Solution, Result** (text only, no numbers or invented statistics).
5. **Gallery (stone).** See §4.5. A two-up asymmetric grid (7/12 + 5/12). **No lightbox.** (Gallery size: D4.)
6. **CtaStrip** (compact, image-backed navy; D9) with the line "Interested in a similar project?" and a text link (white, on-dark) back to all projects.

### 3.7 FAQ — *signature: narrow reading column with a sticky aside*
1. Page header.
2. **Two-column layout (white):** at the start (8/12) the questions grouped under 2–3 H3 group titles; each question is a native `<details>` row separated by hairlines, question in H4, plus/minus icon at the end, answer in body text. At the end (4/12) a **sticky aside**: a `stone` panel (12px radius) with H3 "Still have questions?", one line, and a link/button to Contact. Aside drops below the list on mobile.
3. No closing band (the aside is the CTA).

### 3.8 Contact — *signature: form and info panel split*
1. Page header.
2. **Split (white):** form at the start (7/12) in a `white` card with `border-subtle` border; info panel at the end (5/12) in a `stone` panel.
   - **Demo notice** above the form fields: a `stone` callout with info icon and text stating this is a demo form and sending is disabled (bilingual, from UI dictionary). Not color-only.
   - Form fields per §2.7 in a 2-column grid on `md+`: name, phone, email, project type (select), city (select), message (full width). Fields are **editable**.
   - **Submit button: disabled** (see §2.5), with the helper line beside it ("Demo only: sending is disabled"). Native disabled controls are skipped by keyboard focus, so the explanation must be plain visible text, not a tooltip.
   - Info panel: placeholder address, phone, email, working hours as plain text with icons (phone and email in `dir="ltr"` spans). Below it, a static **sample location block**: flat `stone` rectangle (16:9, 12px radius), pin icon, caption "Sample location — no real address". No embedded map.
3. No closing band. **No WhatsApp** (C1).

### 3.9 404 — *signature: purely typographic*
Centered column on white, generous vertical space. Large "404" numerals in `navy` (Display-scale), H1 ("Page not found"), one short line, two buttons (Home primary, Projects outline), then a short row of text links (About, Services, Contact). No image.
- The **top-level `404.html` is bilingual** (language unknown): Arabic block (RTL) and English block (LTR), each with its own `lang`/`dir`, separated by a hairline; `noindex`.

### 3.10 Page "signature" summary (variety without breaking identity)
| Page | Distinct moment |
|---|---|
| Home | Edge-bleeding split hero, editorial hairline service list, image-backed navy band |
| About | Wide image opening, numbered values, dashed placeholder credentials |
| Services | Alternating image/text feature rows |
| Service detail | Full-width banner, vertical timeline, image-backed navy band |
| Projects | Filter chips, photo-led 3-up grid |
| Project detail | Facts bar, sticky summary, asymmetric gallery |
| FAQ | Sticky aside, narrow reading column |
| Contact | Form/info split, demo callout |
| 404 | Typographic only |
All share: same header/footer, tokens, type scale, button/hairline language, breadcrumb style, and photography grade.

**Closing patterns (updated by D9, 2026-12-06).** Every closing CTA section is **image-backed**: the decorative `cta-bg` image (`alt=""`, lazy) under a flat navy scrim (about 75% opacity), white text, accent focus outlines (`data-surface="dark"`). Layouts are unchanged. `CtaBand` (centered H2, optional lead, primary + optional on-dark button) appears on Home and Service detail. `CtaStrip` (compact: one line + primary button, or a white text link on Project detail; side by side on `md+`, stacked below) appears on About, Services, Projects, Project detail. If the image is missing, either band falls back to flat navy. FAQ uses its aside; Contact and 404 have none.

---

## 4. Shared components

### 4.1 Header and navigation
- Light: `white` at ~95% with `border-subtle` bottom hairline. **Sticky.** Height 72px (lg+), 64px below. On scroll the hairline gains a very soft shadow (150ms, motion-safe). No shrinking or hiding behaviour.
- Layout: logo at the start; nav links (6: Home, About, Services, Projects, FAQ, Contact) centered/near the end; language switcher; header CTA button at the end. All mirrored in RTL.
- Nav links: 16px weight 500, `navy`. Hover: underline. **Active: `aria-current="page"` plus a 2px `accent` underline and weight 600** (not color alone).
- Language switcher: small text link, `ink-muted` with `navy` hover, link text in its own language ("English" / "العربية"), globe icon optional.
- Header CTA: **Secondary** button (`navy` fill, `white` text) labelled "Request a quote" / «اطلب عرض سعر» (D3, D8). Not gold, so a page's primary CTA stays the only gold-filled button in view (§8 rule 3).
- **Logo:** simple SVG wordmark lockup: Arabic "بنيان" in Cairo 700 `navy`, with "BONYAN CONTRACTING" in Inter 600, small, tracked, beneath or beside it, and a single short `accent` bar as the only mark. No icon-in-circle, no building clip-art.

### 4.2 Mobile navigation (below `lg`)
- Header shows logo, language switcher (compact), and a 44×44 menu button (`aria-expanded`, `aria-controls`).
- Opens as a **dropdown panel under the header** (not a full-screen overlay, no page scrim, no focus trap): `white`, `border-subtle` top hairline, links as 56px rows separated by hairlines, 18px text, CTA button at the bottom (full width, same **Secondary**/navy variant as the desktop header CTA, D8). Scrolls internally if tall.
- Closes on Esc, on link click, and on toggle; focus returns to the toggle. Open/close 200ms (motion-safe).

### 4.3 Footer
- `stone` background, `border-subtle` top hairline. Light, consistent with the light theme.
- Desktop: 4 columns, **brand block** (wordmark, 2-line description), **Pages** links, **Services** links, **Contact** placeholders (plain text, `dir="ltr"` for phone/email).
- Bottom bar (hairline above): the two **mandatory disclaimers** in the active language (demo notice and AI-imagery notice, exact strings in `REQUIREMENTS` §2) at 14px `ink-muted`, plus a "© Bonyan Contracting (fictional)" line.
- Tablet: 2 columns. Mobile: single column with link groups stacked, disclaimers last.
- No social icons, newsletter, or extra widgets.

### 4.4 Buttons, cards, section headings
- Buttons and cards: see §2.5 and §2.6.
- **Section heading pattern:** eyebrow (`accent-strong`) over H2 (`navy`), optional lead (`ink-muted`, max 60ch). Start-aligned; centered only on 404 and CTA bands. No ornamental rules or underline flourishes. Use this one pattern everywhere; vary the layout around it, not the heading itself.

### 4.5 Service cards (two uses of one visual language)
- **Compact row (Home):** numeral, H3, one-line summary, trailing arrow, hairline separator; no image.
- **Feature row (Services):** image 4:3 (12px radius), numeral, H2, summary, 3 check-item list, text link. On mobile it stacks image first, then text, still with a hairline separator (not a boxed card).
Both share numerals, spacing, and link style.

### 4.6 Project gallery
- Static, responsive grid: first image large (7/12, 3:2), second image (5/12, 3:2) on desktop; stacked full width on mobile with 12px gaps. Same radius and no captions overlaid on images. No lightbox, no carousel, no zoom. Each image has bilingual `alt`.

### 4.7 Breadcrumbs
- On every inner page (not Home, not 404): `Home / Section / Current`, 14px `ink-muted`, links `navy` with underline on hover, chevron separators (flip in RTL), current page as plain text with `aria-current="page"`. Placed above the H1 in the page header. Long names truncate to one line with an ellipsis. Must exactly match the `BreadcrumbList` JSON-LD.

### 4.8 Other recurring patterns
- **CtaBand / CtaStrip:** see §3.10.
- **Sample labels:** a small neutral tag ("Sample" / "نموذج") in `ink-muted` with `border-subtle` outline for testimonials, team, credentials. Always visible, never rotated or hidden.
- **Placeholder block** (image missing): flat `stone` rectangle with the same aspect ratio and radius as the final image, so layout never shifts.

---

## 5. Imagery and photography

All photography is **AI-generated concept imagery**, produced from `IMAGE_PROMPTS.md`, and must be disclosed in the footer (`REQUIREMENTS` §2). The goal is a cohesive, believable set, not a pile of isolated renders.

**Look**
- Realistic, high-end residential architectural photography. Sharp, clean, natural light (soft golden hour or bright overcast). Consistent warm-neutral grade across the whole set.
- Subjects: modern Levantine/Jordanian residential architecture (limestone cladding, white render, light timber, flat roofs, terraces, olive trees).
- Composition: straight verticals, level horizon, eye-level or slightly low viewpoint, 24–35mm look, uncluttered foregrounds, intentional negative space. Interiors: wide, tidy, natural window light, minimal styling.
- Allowed variation: time of day within the same two lighting moods; project identity through form and material, not through color grade.

**Consistency rules**
- Same materials family, same grade, same level of finish across all images. Reject outliers.
- No people's faces, no text, no logos, no watermarks, no real landmarks.
- **Owner-approved exceptions (2026-12-05):** `service-supervision` shows two site workers (one face partly visible) with a logo on their vests, and `project-5-cover` shows a small house number. Accepted as delivered; no other image may break these rules.
- No HDR look, oversaturated skies or lawns, fisheye distortion, tilted horizons, plastic-looking textures, warped windows, malformed stairs, or garbled details. Regenerate instead of cropping around defects.
- No duplicated images: the same image may reappear only as the same project/service (e.g., a project cover on Home and on Projects), never to fill a different slot.
- Avoid anything that reads as cheap stock (generic smiling-crew shots, hard hats on white backgrounds, cliché blueprint close-ups).

**Aspect ratios and crops used by the layouts:** 16:9 (hero, banners, wide about image, closing band), 3:2 (project tiles and cover, shown from 4:3 sources), 4:3 (service images, gallery). Default focal alignment `object-position: center 40%` to keep rooflines. No crop narrower than 16:9.

**Delivery:** responsive WebP variants per `REQUIREMENTS` §10 (hero eager, everything else lazy, always with width/height and bilingual alt). A flat `stone` placeholder shows until an image exists.

**Image budget per page** (from the current prompt set): Home hero, 3 project covers, closing-band image; About 1; Services 4 service images; Service detail 1 (the service image, as banner); Projects 6 covers; Project detail 2 (cover + detail); FAQ, Contact, 404 none. Since D9, About, Services, Service detail, Projects and Project detail also show the closing-band image (`cta-bg`, the same slot on every page, so not a duplicate in the sense above). Project galleries use the two images per project (D4).

---

## 6. Responsive design

Mobile-first. Breakpoints are Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Verified at 360, 768, 1280 and 1920px. **Mobile is re-composed, not shrunk.**

| Pattern | Desktop (`lg+`) | Tablet (`md`–`lg`) | Mobile (`<md`) |
|---|---|---|---|
| Header | Full nav + CTA | Logo, language, menu button | Same as tablet, 64px height |
| Home hero | Text 5 / image 7, image bleeds to edge | Image above text, 16:9, full width | Image first (4:3), text below, CTAs full width stacked |
| Trust strip | 4 in a row | 2×2 | 2×2 (icons above text) |
| Services list (Home) | Sticky heading 5 + list 7 | Heading above list | Same, stacked |
| Services page rows | Image/text alternating | Alternating, tighter | Image first, then text, no alternation |
| Featured projects | 7/5 asymmetric | 2 columns | 1 column |
| Projects grid | 3 columns | 2 columns | 1 column; filter chips scroll horizontally if needed |
| Process steps | Horizontal with hairline | 2×2 | Vertical timeline, hairline spine at the reading start |
| Testimonials | Large + two stacked | Large, then two side by side | Stacked |
| Project/Service banner | 16:9 | 16:9 | 4:3 crop |
| Facts bar | 3 inline | 3 inline | Stacked, hairlines between |
| Form + info | 7/5 | Stacked, form first | Stacked, fields single column |
| FAQ + aside | 8/4 with sticky aside | Aside below | Aside below |
| Footer | 4 columns | 2 columns | 1 column |

**Rules:** touch targets ≥44px; no horizontal scroll at any width; hero H1 never exceeds 3 lines on mobile; section padding drops to `py-16` on mobile; on mobile prioritize one primary CTA per screen.

**RTL/LTR**
- Build with logical utilities only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `border-s`). No physical `left/right` utilities.
- Split layouts mirror automatically (text still starts at the reading start). Directional icons (arrows, chevrons, breadcrumb separators, select chevron) flip with `rtl:`. Non-directional icons do not.
- Wrap embedded opposite-direction content (phone, email, English names inside Arabic text) in `dir="ltr"` spans or `<bdi>`.
- Arabic gets taller line height, no tracking, no uppercase, no italics. Check every component in both languages; Arabic strings are usually longer or shorter than English, so layouts must not depend on equal text length.

---

## 7. Motion and interactions

Light, functional, professional. Motion supports hierarchy; it never entertains.

**Allowed (all ≤300ms, ease-out, opacity/transform only)**
- **Scroll reveal:** subtle fade-up (about 12px) once per element, only for sections below the fold, max 4 staggered items (60ms steps). Content must be visible without JavaScript and in the prerendered HTML; the hidden start state is applied only after mount and only to off-screen elements.
- **Hover:** buttons (lift + slight darkening), project tiles (image scale 1.03, title underline), cards (soft elevation), text links (underline).
- **Header:** hairline/shadow appears on scroll (150ms).
- **Mobile menu panel:** open/close 200ms.
- **FAQ:** plus/minus icon rotation (200ms). The `<details>` content itself opens instantly.
- **Focus:** instant, never animated.

**Forbidden:** parallax, autoplay or auto-advancing carousels, marquees, typewriter text, animated counters, scroll-jacking, page transitions, cursor effects, bounce/spring/elastic easing, animated gradients, looping animations, loading spinners for static content, animation libraries.

**Reduced motion:** under `prefers-reduced-motion: reduce`, disable all transforms, scale, and fade transitions (state changes become instant). Use Tailwind `motion-safe:` / `motion-reduce:`. Hover and focus colors/underlines remain.

**Interaction details:** visible `:focus-visible` outline on everything (2px, offset 2px); hover is never the only way to reveal information; after client-side navigation, focus moves to the page H1 (not on first load).

---

## 8. Visual quality rules (avoid list)

Do not:
1. **Crowd sections.** One main idea per section; no more than 6 items in any one group; keep generous space (§2.4).
2. **Repeat similar cards without reason.** At most one card-style section of similar items per page; use lists, rows, split layouts and photo tiles for the rest.
3. **Overuse gold.** Gold budget: primary button fills, thin 2px accents, small icons, and `accent-strong` for eyebrows/numerals. No gold section backgrounds, no gold gradients, no more than one gold-filled button visible per viewport, never gold text on white/stone except `accent-strong`.
4. **Repeat the same section design on every page.** Each page has its own signature moment (§3.10). Reuse components, but vary composition.
5. **Mix inconsistent images.** One grade, one material family, one lighting logic (§5). No placeholders mixed with finished images on a launched page.
6. **Add decoration that does not serve content:** no blobs, shapes, dividers with ornaments, background patterns, floating badges, icon-in-circle grids, stock icon sets with mixed stroke weights, emoji.
7. **Look like a template or a cheap demo:** no lorem ipsum anywhere, no default Tailwind blue, no centered-everything layouts, no "hero + 3 icon cards + 3 more cards" skeleton, no stock-looking testimonials with avatars and star ratings, no generic CTA copy repeated on every page, no tiny low-contrast text, no inconsistent radii or spacing.
8. Use more than one navy band per page, or put navy in the header/footer.
9. Add dark mode, gradients (other than the flat navy scrim over the closing-band image), glassmorphism, heavy shadows, or full-screen overlays.
10. Use invented credentials, statistics, ratings, license numbers or awards anywhere in the visual design (placeholders must be visibly labelled "Sample").

---

## 9. Project constraints

- **Demo for a fictional company.** All content is invented; nothing implies a real business.
- **Disclaimers:** use the exact footer strings in `REQUIREMENTS` §2 (demo notice and AI-generated imagery notice, in the active language). Sample testimonials, team and credentials are visibly labelled. Contact details are plain-text placeholders (`+962 7X XXX XXXX`, `info@example.com`), not `tel:`/`mailto:` links.
- **No WhatsApp** buttons, links, or floating widgets (C1).
- **Contact form is display-only:** fields are editable; the submit button is **disabled and unclickable**; **no validation, no submission, no network requests, no storage, no logging** of any value (C2). A visible demo notice explains this.
- **Front-end only,** per `REQUIREMENTS` §2/§7. No backend, CMS, auth, payments, analytics, cookies.
- **Not designed (out of scope):** lightbox/zoom, carousels, blog, site search, social icons, newsletter, chat, cookie banner, map embeds, video, dark mode, language auto-detection.
- **Do not add features** beyond `REQUIREMENTS`. If a visual idea needs a new component, dependency or behaviour, ask first.

---

## 10. Owner decisions (resolved 2026-12-05)

| ID | Decision | Outcome |
|---|---|---|
| D1 | Light theme with navy limited to one closing band (Home, Service detail) | Approved; extended by D9 (closing band on every page that has a closing CTA, still at most one per page) |
| D2 | `border-subtle` `#E3DED5` token | Approved |
| D3 | CTA wording | Keep "Request a quote" / «اطلب عرض سعر» |
| D4 | Project gallery size | Two images per project, no repeats |
| D5 | No WhatsApp; display-only form | Confirmed |
| D6 | "Required" markers on fields | None (nothing is validated) |
| D7 | Footer credit line for Ascendra Tech | Not included |
| D8 | Header "Request a quote" CTA vs one gold-filled button per viewport (§8 rule 3) | Header CTA uses **Secondary** (`navy` fill, `white` text) on desktop and in the mobile menu, consistently. The Home hero primary CTA stays gold (`accent` fill, `navy` text) and is the page's main action; hero and closing-band CTAs are unchanged. The header itself stays light: a navy button is not a navy surface or band (§2.2, §8 rule 8). |
| D9 | Closing CTA backgrounds (owner decision, 2026-12-06) | **All closing CTA sections use architectural photography under a dark navy overlay.** The Service detail CtaBand and the CtaStrip (About, Services, Projects, Project detail) change from flat backgrounds to `cta-bg` under the same flat navy scrim (~75%) as the Home band. Copy, layout, typography, button styles, spacing and responsive behaviour are unchanged; strip text and the Project detail text link turn white for contrast. `cta-bg` is reused because it is the image made for this slot (§5: no project or service image fills a different slot). FAQ aside, Contact and 404 are not closing CTA sections and are unchanged. |

---

## Design Principles for Claude Code

1. **Read before building:** `REQUIREMENTS.md`, this file, `PROGRESS.md`. If they conflict (see §0), stop and ask.
2. **Light theme only.** White and stone backgrounds; navy appears in at most one closing band per page; header and footer are light.
3. **Tokens, not hex.** Use `navy`, `accent`, `accent-strong`, `stone`, `ink`, `ink-muted`, `border-strong`, `border-subtle` (once approved). Never invent colors.
4. **Gold is punctuation.** Primary buttons, thin accents, small icons; gold text on light backgrounds only as `accent-strong`; never white text on `accent`.
5. **Photography leads; whitespace frames it.** Prefer large images, hairline dividers and split layouts over boxed cards.
6. **One heading pattern** (eyebrow + H2 + lead), start-aligned, everywhere. Vary composition, not the pattern.
7. **Every page gets its own signature moment** (§3.10). Do not clone a section layout across pages.
8. **Logical direction only.** No `left/right` utilities; flip directional icons in RTL; wrap embedded LTR content in `dir="ltr"`; no Arabic letter-spacing, uppercase or italics.
9. **Type scale and rhythm:** fluid scale from §2.3, nothing below 14px, `py-16 md:py-24` sections, 44px minimum targets.
10. **Mobile is re-composed** per §6, not scaled down.
11. **Motion is minimal:** ≤300ms, opacity/transform only, no libraries, all disabled under reduced motion; content is visible without JavaScript.
12. **Icons are inline SVG** in one line style; no icon library or extra dependencies.
13. **No WhatsApp. The contact form is display-only:** editable fields, disabled submit, no validation, no storage, no logging; show the visible demo notice.
14. **Always show the disclosures:** footer disclaimers, "Sample" labels, dashed placeholder credentials, plain-text placeholder contacts. Never invent credentials, stats or ratings.
15. **Images:** one consistent grade, no duplicates in different slots, always width/height and bilingual alt, placeholder block until an image exists.
16. **Stay in scope.** No lightbox, carousel, map embed, dark mode or other additions without approval.
17. **Verify in both languages and at 360/768/1280/1920px** before marking a visual task done; update `PROGRESS.md` when finished.
