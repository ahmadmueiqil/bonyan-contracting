# Project instructions

This is the Bonyan Contracting demo website (a fictional company, built as a portfolio piece).

## Project reference files
Four files govern this project. Each has one role:
- `REQUIREMENTS.md` defines **what to build**: scope, functionality, pages, and hard constraints.
- `DESIGN_DIRECTION.md` defines **how the website should look and feel**: visual identity, page layouts, styling, and user experience direction.
- `PROGRESS.md` tracks **implementation status**: completed tasks, current work, and upcoming work.
- `CLAUDE.md` (this file) defines **how you work** and how the three files above must be followed.

## Start of every session
1. Read `REQUIREMENTS.md` (project scope, functionality, and hard constraints).
2. Read `DESIGN_DIRECTION.md` (visual identity, page layouts, styling, and user experience direction).
3. Read `PROGRESS.md` (current implementation status and next steps).
4. Continue from "Next step". Do not redo finished work.

## Design reference is mandatory
- `DESIGN_DIRECTION.md` is a **mandatory reference, not optional inspiration**. Follow it whenever you implement or modify any page, component, layout, or visual element.
- Before building or changing anything visual, check the relevant sections of `DESIGN_DIRECTION.md` (page direction, shared components, imagery, responsive behavior, motion, and its "Design Principles for Claude Code").
- Do not substitute your own visual choices, styles, or layouts where `DESIGN_DIRECTION.md` specifies direction.

## Conflicts between reference files
- If `REQUIREMENTS.md` and `DESIGN_DIRECTION.md` conflict, **do not silently choose one, invent a solution, or ignore either file**.
- Identify the conflict, explain it briefly, and **ask for clarification before implementing the affected part**. Continue with unaffected work.
- `DESIGN_DIRECTION.md` section 0 records conflicts the owner has already resolved. If it ever lists an open conflict, do not implement the affected part until it is resolved and the files are updated.

## While working
- Work milestone by milestone, in small tasks. Finish and verify one before the next.
- Follow `REQUIREMENTS.md` exactly. Do not add features, pages, or dependencies that it does not list. If something is unclear or missing, ask before guessing.
- Keep content in typed data files `src/data/*.ts` as `Localized` `{ ar, en }` objects. No hard-coded text in components.
- Never invent real-looking credentials, statistics, license numbers, or real company/brand names (see REQUIREMENTS §2).
- Use TypeScript strict mode. Avoid `any` and `@ts-ignore`; if truly unavoidable, use `@ts-expect-error` with a one-line reason and log it in `PROGRESS.md`.
- Follow the layer rules in `REQUIREMENTS.md` §8 (`components/ui` is generic and props-only; `sections` receive content as props; only `pages` import content from `data/`).
- Do not add a dependency outside the whitelist in `REQUIREMENTS.md` §7 without a written justification and the owner's approval.
- Run `npm run typecheck`, `npm run lint`, and `npm run build` before marking a task done.

## End of every task
- Update `PROGRESS.md`: tick the task, set "Last updated", rewrite "Next step", and log any decision or open issue.
- Do not commit to git unless asked.
