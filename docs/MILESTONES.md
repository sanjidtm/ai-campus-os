# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation, Design Tokens, Fonts, Shared Layout, Navigation & Reusable Components
**Status:** Completed (awaiting review & approval before Milestone 2)

- [x] Pull latest `origin/main` and review `README.md`, `docs/BLUEPRINT.md`, and `docs/ANTIGRAVITY_PROMPT.md`
- [x] Create architecture summary (`docs/ARCHITECTURE.md`), milestone tracker (`docs/MILESTONES.md`), and assumptions log (`docs/ASSUMPTIONS.md`)
- [x] Scaffold single Next.js App Router project with strict TypeScript & Tailwind CSS
- [x] Configure design tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`) with light and dark themes
- [x] Configure `Inter` and `Noto Sans Malayalam` fonts via `next/font/google`
- [x] Build configurable pilot context, typed domain interfaces, and Phase 2 Supabase-ready service interfaces
- [x] Build English/Malayalam i18n dictionary foundation and preference switcher
- [x] Build responsive shared layout: desktop collapsible sidebar + top header, mobile compact header + accessible drawer
- [x] Build reusable UI primitives and shared components (`Button`, `Badge`, `Card`, `Input`, `Label`, `Textarea`, `Select`, `Switch`, `Separator`, `Skeleton`, `Alert`, `PageHeader`, `StatCard`, `SectionCard`, `EmptyState`, `DemoModeBanner`, `ThemeToggle`, `LanguageToggle`, `StatusPill`, `BrandMark`)
- [x] Add Milestone 1 routes (`/`, `/design-system`, `/architecture`, `not-found`) with zero dead links
- [x] Add PWA-ready manifest (`src/app/manifest.ts`) and placeholder geometric SVG icon
- [x] Run app, type-check, lint, and production build; fix any blocking errors
- [x] Update `README.md` and milestone status, commit, and push to `main`

## Remaining Milestones (Do Not Start Until Approved)

- [ ] **Milestone 2:** Demo authentication, role selection (`student@demo.edu`, `parent@demo.edu`, `faculty@demo.edu`, `admin@demo.edu`), role-aware navigation, route shells
- [ ] **Milestone 3:** Public website (7 main screens)
- [ ] **Milestone 4:** Student portal (12 screens) and parent portal (6 screens, linked fictional student only)
- [ ] **Milestone 5:** Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [ ] **Milestone 6:** AI Digital Library interface (6 screens), sample PDF viewer, and clearly labelled sample AI chat with sample citations
- [ ] **Milestone 7:** AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`) with validation
- [ ] **Milestone 8:** Full English/Malayalam localization coverage and mobile/tablet refinement
- [ ] **Milestone 9:** QA, accessibility sweep, bug fixing, final documentation, and preview deployment
