# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation & Shared System — Completed (approved)
## Milestone 2: Demo Authentication & Role Shells — Completed (approved)
## Milestone 3: Public Website (7 Main Screens) — Completed (approved)
## Milestone 4: Student Portal (12 Screens) & Parent Portal (6 Screens) — Completed (approved)
## Milestone 5: Faculty Portal (9 Screens) & Central Admin Portal (12 Screens) — Completed (approved)
## Milestone 6: AI Digital Library (6 Main Screen Templates) — Completed (approved)
## Milestone 7: AI Virtual Lab (7 Main Screen Templates) & Ohm's Law Simulator — Completed (approved)

## Milestone 8: Full English/Malayalam Localization & Mobile/Tablet Refinement — Completed (approved)

## Milestone 8.1: Public Website Editorial Redesign (7 Public Screens)
**Status:** Completed (awaiting review & approval before Milestone 9)

- [x] Load `Source Serif 4` display font in `src/app/layout.tsx` alongside `Inter` and `Noto Sans Malayalam`
- [x] Add strictly scoped `.public-editorial` burgundy/warm-alabaster/charcoal/gold tokens (light & dark) and `prefers-reduced-motion`-safe keyframe animations in `src/app/globals.css`
- [x] Create original placeholder monogram (`src/components/public/iet-monogram.tsx`), lightweight motion primitives (`Reveal`, `AnimatedCounter`, `ParallaxBackdrop`, `PageHeroBanner` in `src/components/public/editorial-motion.tsx`), and original multi-layer SVG visuals (`src/components/public/editorial-artwork.tsx`)
- [x] Rebuild `PublicShell` (`src/components/layout/public-shell.tsx`) with transparent-over-hero → frosted-solid-on-scroll university header, accessible dropdown menus (existing routes & homepage anchors only), animated mobile drawer, utility strip (`DEMO MODE`, EN/ML, theme), and 5-column university footer
- [x] Redesign Homepage (`src/features/public/home-view.tsx`) with all 12 sections (Hero, University Introduction, Discover IET, Academic Departments, Research & Innovation demo, Campus Life demo, animated blueprint Statistics, Latest News & Events, AI Digital Library, AI Virtual Lab, Admissions placeholder CTA, Footer)
- [x] Redesign all 6 inner public pages (`/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact`) while preserving all search, filters, contact form validation, demo notices, EN/ML localization, and light/dark themes
- [x] Update stale milestone references in `src/data/public-demo-data.ts`
- [x] Add bilingual editorial strings in `src/i18n/dictionaries/modules/editorial.ts` merged into `en.ts` / `ml.ts`
- [x] Preserve Student/Parent/Faculty/Admin portals, AI Digital Library, and AI Virtual Lab completely untouched
- [x] Run type-check, lint, production build, and interactive browser QA across EN/ML, light/dark, scroll header, reduced motion, responsive widths (`360px`–`1280px`), and portal smoke checks
- [x] Update documentation, commit, and push to `main`

## Remaining Milestone (Do Not Start Until Approved)

- [ ] **Milestone 9:** Final QA, hydration warning investigation, bug fixing, final documentation, and preview deployment
