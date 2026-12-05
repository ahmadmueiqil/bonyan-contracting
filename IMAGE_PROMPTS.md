# IMAGE PROMPTS — Bonyan Contracting

Use these in any AI image generator. Keep each original (PNG or JPG) with the exact base file name shown below (for example `hero.png`) in `images-src/` (git-ignored, kept by the owner). The project's `optimize-images` script converts them to WebP variants in `public/images/`. The visual style rules are in `DESIGN_DIRECTION.md` §5.

## Rules for every image
- Photorealistic architectural/interior photography, natural light, high detail, clean composition.
- **No text, no logos, no watermarks, no signs, no people's faces** (people may appear only small, from behind, or not at all).
- No real landmarks or recognisable real buildings.
- Setting: modern Jordanian / Levantine residential architecture (limestone-clad facades, flat roofs, terraces, olive trees, warm Mediterranean light).
- Consistent look across all images: same time-of-day feel (soft golden hour or bright overcast), neutral warm colour grading.
- No two images may show the same scene or the same building (except cover + detail of the same project).

## Shared style prefix (paste at the start of every prompt)
`Professional architectural photography, photorealistic, natural light, sharp detail, modern Levantine residential architecture with limestone facade, no text, no logos, no watermark, no people,`

## Delivered set review (2026-12-05)
All 19 images are delivered and accepted (PNG; 4:3 images are 1448×1086, 16:9 images are 1672×941). The set is visually consistent.
- `about` was regenerated on 2026-12-05 (the first version duplicated `service-construction`). The new version shows a different building.
- **Owner-approved exceptions:** `service-supervision` shows two site workers (one face partly visible) with a company logo on their vests; `project-5-cover` shows a small house number on a gate pillar. They are accepted as delivered. Do not flag or regenerate them.
No image needs regeneration. The prompts below are kept for reference only.

## General images
| File | Ratio | Prompt (after the prefix) | Status |
|---|---|---|---|
| `hero` | 16:9 | wide shot of a modern two-storey limestone villa at golden hour, landscaped garden, olive trees, clear sky, calm and premium mood | Accepted |
| `about` | 16:9 | stone house under construction with an arched entrance, scaffolding, olive tree, golden light (delivered version) | Accepted (regenerated) |
| `cta-bg` | 16:9 | blurred soft-focus exterior of a finished villa terrace at dusk, warm lights, lots of empty space for overlaid text | Accepted |

## Services (4:3)
| File | Prompt (after the prefix) | Status |
|---|---|---|
| `service-construction` | a residential villa under construction, concrete frame complete, scaffolding, clean site, blue sky | Accepted |
| `service-finishing` | bright finished living room interior, polished stone floor, neutral walls, large windows, no furniture clutter | Accepted |
| `service-renovation` | an older limestone house mid-renovation, fresh plaster on part of the facade, ladders, tidy work area | Accepted |
| `service-supervision` | two site workers reviewing drawings in front of a building under construction | Accepted (owner exception) |

## Projects (each project: cover 4:3 + detail 4:3)
| File | Prompt (after the prefix) | Status |
|---|---|---|
| `project-1-cover` | contemporary three-storey family villa with limestone and white render, garden and driveway, daylight | Accepted |
| `project-1-detail` | double-height entrance hall of that villa, stone staircase, large window, warm light | Accepted |
| `project-2-cover` | compact modern two-storey house on a sloped plot, terraced garden, limestone cladding | Accepted |
| `project-2-detail` | open-plan kitchen and dining area, light wood and stone, natural light | Accepted |
| `project-3-cover` | residential apartment building, four floors, limestone facade, balconies, street view at golden hour | Accepted |
| `project-3-detail` | modern apartment bathroom, large-format tiles, clean lines, soft light | Accepted |
| `project-4-cover` | restored traditional stone house with arched windows, fresh finish, small courtyard | Accepted |
| `project-4-detail` | restored interior with arched doorway and exposed stone wall, warm light | Accepted |
| `project-5-cover` | villa exterior after full finishing: landscaped front, stone fence, lighting, evening blue hour | Accepted (minor: small house number) |
| `project-5-detail` | master bedroom with neutral tones, wood floor, wardrobe wall, soft daylight | Accepted |
| `project-6-cover` | home extension: new second floor added to an existing house, matching limestone, clean junction | Accepted |
| `project-6-detail` | rooftop terrace with seating area and view over rolling hills, late afternoon light | Accepted |

## Tips
- Generate 3–4 variants per image and keep the most realistic. Reject any with distorted windows, odd stairs, garbled text, or strange hands.
- Keep the same generator and similar settings so the new images match the delivered set.
- Keep new images at least as large as the delivered ones (1448×1086 for 4:3, 1672×941 for 16:9). The site never upscales images.
- The site footer states that images are AI-generated concept imagery.
