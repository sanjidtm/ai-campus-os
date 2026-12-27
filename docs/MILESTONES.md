# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation, Design Tokens, Fonts, Shared Layout, Navigation & Reusable Components
**Status:** Completed (approved)

- [x] Next.js App Router scaffold, strict TypeScript, Tailwind CSS v4, brand tokens, light/dark themes, `Inter` & `Noto Sans Malayalam` fonts
- [x] Responsive sidebar shell, reusable UI primitives, EN/ML foundation, configurable pilot context, PWA manifest/icon, docs
- [x] Verified, committed, and pushed

## Milestone 2: Demo Authentication, Role Selection, Role-Aware Navigation & Route Shells
**Status:** Completed (approved)

- [x] Four demo auth screens: `/login`, `/select-role`, `/forgot-password`, `/reset-password`
- [x] Fictional `@demo.edu` identities, non-sensitive `DemoSessionProvider`, Sign Out & Reset Demo
- [x] Role-aware navigation and protected route shells (`/student`, `/parent`, `/faculty`, `/admin`, `/library`, `/virtual-lab`)
- [x] Verified, committed, and pushed

## Milestone 3: Public Website (7 Main Screens)
**Status:** Completed (awaiting review & approval before Milestone 4)

- [x] Pull latest `origin/main` and re-read documentation
- [x] Create shared typed mock data (`src/types/public.ts`, `src/data/public-demo-data.ts`) with zero fabricated rankings, accreditation, staff identities, phone numbers, fees, or regulations
- [x] Add original abstract geometric SVG hero visual (`src/components/shared/campus-hero-visual.tsx`) with zero official logos or copyrighted hotlinked images
- [x] Add dedicated public college-website layout (`src/components/layout/public-shell.tsx`) while preserving the internal sidebar layout for `/design-system`, `/architecture`, auth, and protected route shells
- [x] Build all 7 public screens: `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact`
- [x] Implement filtering & search on `/departments`, `/faculty-directory`, and `/events`
- [x] Implement validated demo enquiry form on `/contact` (inline errors, demo-only success alert, immediate input reset, zero data sent or stored)
- [x] Keep EN/ML switching working across public navbar, hero, and page headings; preserve light/dark themes, keyboard accessibility, and mobile drawer responsiveness
- [x] Run app and interactively test all 7 public routes, filters, contact validation, EN/ML toggle, dark/light toggle, mobile layout (`390×844`), preservation checks, type-check, lint, and production build
- [x] Update documentation, commit, and push to `main`

## Remaining Milestones (Do Not Start Until Approved)

- [ ] **Milestone 4:** Student portal (12 screens) and parent portal (6 screens, linked fictional student only)
- [ ] **Milestone 5:** Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [ ] **Milestone 6:** AI Digital Library interface (6 screens), sample PDF viewer, and clearly labelled sample AI chat with sample citations
- [ ] **Milestone 7:** AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`) with validation
- [ ] **Milestone 8:** Full English/Malayalam localization coverage and mobile/tablet refinement
- [ ] **Milestone 9:** QA, accessibility sweep, bug fixing, final documentation, and preview deployment
