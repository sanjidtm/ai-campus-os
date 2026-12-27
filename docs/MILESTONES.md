# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation, Design Tokens, Fonts, Shared Layout, Navigation & Reusable Components
**Status:** Completed (approved)

## Milestone 2: Demo Authentication, Role Selection, Role-Aware Navigation & Route Shells
**Status:** Completed (approved)

## Milestone 3: Public Website (7 Main Screens)
**Status:** Completed (approved)

## Milestone 4: Student Portal (12 Screens) & Parent Portal (6 Screens)
**Status:** Completed (approved)

## Milestone 5: Faculty Portal (9 Screens) & Central Admin Portal (12 Screens) with Demo CRUD
**Status:** Completed (awaiting review & approval before Milestone 6)

- [x] Pull latest `origin/main` and re-read documentation
- [x] Extend shared `PortalDataProvider` with typed CRUD overrides, Faculty assigned class scoping (`sub-401`, `sub-402`, `sub-405`), live attendance marking, and full `Reset Demo Data`
- [x] Add reusable accessible inline delete confirmation component (`src/components/shared/confirm-delete-button.tsx`)
- [x] Update role-aware sidebar/mobile navigation & EN/ML labels for all 9 Faculty and 12 Admin screens
- [x] Build all 9 Faculty Portal screens: `/faculty`, `/faculty/classes`, `/faculty/attendance`, `/faculty/timetable`, `/faculty/students`, `/faculty/assignments`, `/faculty/materials`, `/faculty/marks-exams`, `/faculty/ai-assistant`
- [x] Build all 12 Central Admin Portal screens: `/admin`, `/admin/users`, `/admin/students`, `/admin/faculty`, `/admin/departments`, `/admin/courses-subjects`, `/admin/attendance`, `/admin/timetable`, `/admin/examinations`, `/admin/library` (metadata demo only), `/admin/virtual-lab` (metadata demo only), `/admin/settings-reports`
- [x] Preserve AI Library (`/library`) and Virtual Lab (`/virtual-lab`) user routes as protected Milestone 2 shells only
- [x] Verify live attendance calculation propagation (`84%` → `84.6%`, `22/26`) and Faculty CRUD reflection in Student & Parent portals
- [x] Verify inline validation, inline delete confirmation (`Cancel` & `Confirm`), `Reset Demo Data`, cross-role guards, EN/ML toggle, dark/light toggle, mobile layout (`390×844`)
- [x] Run type-check, lint, clean production build (59 static routes), and interactive browser QA
- [x] Update documentation, commit, and push to `main`

## Remaining Milestones (Do Not Start Until Approved)

- [ ] **Milestone 6:** AI Digital Library interface (6 screens), sample PDF viewer, and clearly labelled sample AI chat with sample citations
- [ ] **Milestone 7:** AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`) with validation
- [ ] **Milestone 8:** Full English/Malayalam localization coverage and mobile/tablet refinement
- [ ] **Milestone 9:** QA, accessibility sweep, bug fixing, final documentation, and preview deployment
