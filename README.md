# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context (`PILOT-EE`, placeholder code).

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data. All authentication and route guards in Phase 1 are **demo-only client-side routing**, not production authorization.

## Current Status — Milestone 5 Complete (59 Static Routes)

- **Milestone 1 (Foundation):** Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, brand tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`), light/dark themes, `Inter` & `Noto Sans Malayalam` fonts, responsive layout shell, reusable UI primitives, EN/ML foundation, configurable pilot settings, and PWA manifest.
- **Milestone 2 (Demo Auth & Role Shells):** `/login`, `/select-role`, `/forgot-password`, `/reset-password`, fictional `@demo.edu` identities, non-sensitive `DemoSessionProvider`, role-aware navigation, and protected route shells for AI Library and Virtual Lab.
- **Milestone 3 (Public Website — 7 Screens):** `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact` with dedicated `PublicShell`, abstract SVG hero visual, filters/search, and validated demo enquiry form.
- **Milestone 4 (Student & Parent Portals — 18 Screens):** 12 Student screens (`/student/*`) and 6 Parent screens (`/parent/*`, strictly linked to `DEMO-EE-001`) sharing one live dataset, formula-derived attendance, and disabled demo fees.
- **Milestone 5 (Faculty & Central Admin Portals — 21 Screens with Demo CRUD):**
  - Extended shared `PortalDataProvider` so Faculty attendance/assignment/material/mark changes and Admin department/subject/timetable/exam/user updates propagate **live** across portals and clear cleanly via **Reset Demo Data**
  - **Faculty Portal (9 screens, scoped to assigned pilot subjects `EE-DEMO-401`, `402`, `405`):** `/faculty`, `/faculty/classes`, `/faculty/attendance`, `/faculty/timetable`, `/faculty/students`, `/faculty/assignments` (CRUD), `/faculty/materials` (CRUD), `/faculty/marks-exams` (CRUD), `/faculty/ai-assistant` (canned demo only)
  - **Central Admin Portal (12 screens, demo CRUD with inline delete confirmation):** `/admin`, `/admin/users`, `/admin/students`, `/admin/faculty`, `/admin/departments`, `/admin/courses-subjects`, `/admin/attendance`, `/admin/timetable`, `/admin/examinations`, `/admin/library` (metadata demo only), `/admin/virtual-lab` (metadata demo only), `/admin/settings-reports`

## Running Locally

```bash
npm install
npm run dev        # Start development server
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint check
npm run build      # Production build
```

*(On Windows PowerShell with restricted script execution policy, use `npm.cmd` instead of `npm`.)*

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Modular architecture, layering rules, demo data flow, and route plan
- [docs/MILESTONES.md](docs/MILESTONES.md) — Strict milestone checklist and review workflow
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md) — Assumptions, unresolved institution-specific data, and known limitations
- [docs/BLUEPRINT.md](docs/BLUEPRINT.md) — Phase 1 blueprint summary
- [docs/ANTIGRAVITY_PROMPT.md](docs/ANTIGRAVITY_PROMPT.md) — Milestone execution prompt

## Milestones

- [x] Milestone 1: Foundation, design tokens, fonts, shared layout, responsive navigation, reusable components
- [x] Milestone 2: Demo authentication, role selection, role-aware navigation, route shells
- [x] Milestone 3: Public website (7 main screens)
- [x] Milestone 4: Student portal (12 screens) and parent portal (6 screens)
- [x] Milestone 5: Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [ ] Milestone 6: AI Library interface and sample chat
- [ ] Milestone 7: Virtual Lab and working Ohm's Law simulator
- [ ] Milestone 8: English/Malayalam localization and mobile refinement
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment
