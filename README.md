# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context (`PILOT-EE`, placeholder code).

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data. All authentication and route guards in Phase 1 are **demo-only client-side routing**, not production authorization.

## Current Status — Milestone 3 Complete

- **Milestone 1 (Foundation):** Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, brand tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`), light/dark themes, `Inter` & `Noto Sans Malayalam` fonts, responsive layout shell, reusable UI primitives, EN/ML localization foundation, configurable pilot settings, and PWA manifest.
- **Milestone 2 (Demo Auth & Role Shells):**
  - Four demo authentication screens: `/login`, `/select-role`, `/forgot-password`, `/reset-password`
  - Fictional identities only (`student@demo.edu`, `parent@demo.edu`, `faculty@demo.edu`, `admin@demo.edu`)
  - Non-sensitive `DemoSessionProvider` (never stores passwords, tokens, secrets, API keys, or real personal data)
  - Role-aware sidebar/header/mobile nav + client-side protected shells (`/student`, `/parent`, `/faculty`, `/admin`, `/library`, `/virtual-lab`)
- **Milestone 3 (Public Website — 7 Main Screens):**
  - Dedicated public college-website chrome (`PublicShell`) with sticky navbar, mobile drawer, `DEMO MODE` notice strip, `Demo Login` / `Select Role` CTAs, EN/ML switcher, theme toggle, and rich footer
  - `/` — Home (hero with original abstract SVG visual, scope metrics, ecosystem cards, pilot spotlight, demo events preview)
  - `/about` — About institution/platform context, transparency policy, principles & phased strategy
  - `/departments` — Departments with filterable Electrical Department configurable pilot (`PILOT-EE`) and future templates
  - `/academics` — Configurable programme templates, 8-semester outline (`S1`–`S8`), and shared attendance formula showcase
  - `/faculty-directory` — Searchable/filterable directory of 6 strictly fictional demo faculty profiles (`@demo.edu`)
  - `/events` — Searchable/filterable demo events, workshops, announcements, and notices from shared typed mock data
  - `/contact` — Placeholder contact card + validated demo enquiry form (no real enquiries sent or stored)

## Live Routes (Milestones 1–3)

- **Public Website:** `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact`
- **Foundation (Internal Sidebar):** `/design-system`, `/architecture`
- **Demo Auth:** `/login`, `/select-role`, `/forgot-password`, `/reset-password`
- **Protected Route Shells:** `/student`, `/parent`, `/faculty`, `/admin`, `/library`, `/virtual-lab`

## Running Locally

```bash
npm install
npm run dev        # Start development server
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint check
npm run build      # Production build
```

*(On Windows PowerShell with restricted script execution policy, use `npm.cmd` instead of `npm`.)*

## Phase 1 Scope Boundary

Phase 1 covers the public college website, student/parent/faculty/admin portals, AI Digital Library, and AI Virtual Lab across 63 main screen templates (English & Malayalam).

Phase 1 does **not** include production authentication, real records, real payments, official university ERP integration, biometric/RFID attendance, production AI APIs, or live RAG.

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Modular architecture, layering rules, demo auth flow, and route plan
- [docs/MILESTONES.md](docs/MILESTONES.md) — Strict milestone checklist and review workflow
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md) — Assumptions, unresolved institution-specific data, and known limitations
- [docs/BLUEPRINT.md](docs/BLUEPRINT.md) — Phase 1 blueprint summary
- [docs/ANTIGRAVITY_PROMPT.md](docs/ANTIGRAVITY_PROMPT.md) — Milestone execution prompt

## Milestones

- [x] Milestone 1: Foundation, design tokens, fonts, shared layout, responsive navigation, reusable components
- [x] Milestone 2: Demo authentication, role selection, role-aware navigation, route shells
- [x] Milestone 3: Public website (7 main screens)
- [ ] Milestone 4: Student and parent portals
- [ ] Milestone 5: Faculty and admin portals with demo CRUD
- [ ] Milestone 6: AI Library interface and sample chat
- [ ] Milestone 7: Virtual Lab and working Ohm's Law simulator
- [ ] Milestone 8: English/Malayalam localization and mobile refinement
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment
