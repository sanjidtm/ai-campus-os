# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation, Design Tokens, Fonts, Shared Layout, Navigation & Reusable Components
**Status:** Completed (approved)

## Milestone 2: Demo Authentication, Role Selection, Role-Aware Navigation & Route Shells
**Status:** Completed (approved)

## Milestone 3: Public Website (7 Main Screens)
**Status:** Completed (approved)

## Milestone 4: Student Portal (12 Screens) & Parent Portal (6 Screens)
**Status:** Completed (awaiting review & approval before Milestone 5)

- [x] Pull latest `origin/main` and re-read documentation
- [x] Build single shared fictional dataset (`src/types/portal.ts`, `src/data/portal-demo-data.ts`, `src/lib/portal-calculations.ts`)
- [x] Build `PortalDataProvider` persisting only non-sensitive fictional mutations in `localStorage` with `Reset Demo Data`
- [x] Build accessible CSS/SVG bar chart (`src/components/shared/mini-bar-chart.tsx`)
- [x] Update role-aware sidebar/mobile navigation & EN/ML labels for all 12 Student and 6 Parent screens
- [x] Build all 12 Student Portal routes: `/student`, `/student/profile`, `/student/attendance`, `/student/timetable`, `/student/subjects`, `/student/assignments`, `/student/materials`, `/student/examinations`, `/student/results`, `/student/leave`, `/student/notifications`, `/student/ai-assistant`
- [x] Build all 6 Parent Portal routes (strictly linked to `DEMO-EE-001`): `/parent`, `/parent/attendance`, `/parent/performance`, `/parent/fees`, `/parent/notices`, `/parent/messages`
- [x] Verify consistent live attendance formula (`Present / Conducted × 100`) across Student and Parent portals (`84%`, `21 / 25`)
- [x] Verify interactive demo actions (profile preferences, assignment submit, materials inline preview, leave validation/submit, notification read, AI canned demo replies, parent message compose, disabled fees payment button, Reset Demo Data)
- [x] Fix QA cosmetic findings (removed literal markdown asterisks in AI assistant greeting; improved mobile wrapping on Parent link alert)
- [x] Preserve Faculty, Admin, AI Library, and Virtual Lab as protected route shells only
- [x] Run type-check, lint, production build, and interactive browser QA across all 19 checks
- [x] Update documentation, commit, and push to `main`

## Remaining Milestones (Do Not Start Until Approved)

- [ ] **Milestone 5:** Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [ ] **Milestone 6:** AI Digital Library interface (6 screens), sample PDF viewer, and clearly labelled sample AI chat with sample citations
- [ ] **Milestone 7:** AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`) with validation
- [ ] **Milestone 8:** Full English/Malayalam localization coverage and mobile/tablet refinement
- [ ] **Milestone 9:** QA, accessibility sweep, bug fixing, final documentation, and preview deployment
