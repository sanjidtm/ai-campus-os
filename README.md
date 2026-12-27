# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context (`PILOT-EE`, placeholder code).

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data. All authentication and route guards in Phase 1 are **demo-only client-side routing**, not production authorization.

## Current Status — Milestone 7 Complete (70 Routes)

All 63 main blueprint screen areas are now implemented across 70 Next.js App Router routes:

- **Milestone 1 (Foundation):** Design tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`), light/dark themes, `Inter` & `Noto Sans Malayalam` fonts, responsive layout shell, reusable UI primitives, PWA manifest.
- **Milestone 2 (Demo Auth & Role Shells):** `/login`, `/select-role`, `/forgot-password`, `/reset-password`, fictional `@demo.edu` identities, non-sensitive `DemoSessionProvider`, role-aware navigation & guards.
- **Milestone 3 (Public Website — 7 Screens):** `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact`.
- **Milestone 4 (Student & Parent Portals — 18 Screens):** 12 Student screens (`/student/*`) and 6 Parent screens (`/parent/*`, linked to `DEMO-EE-001` only).
- **Milestone 5 (Faculty & Central Admin Portals — 21 Screens):** 9 Faculty screens (`/faculty/*`) and 12 Admin screens (`/admin/*`) with live demo CRUD.
- **Milestone 6 (AI Digital Library — 6 Screens):** `/library`, `/library/catalogue`, `/library/book/[id]`, `/library/pdf-viewer`, `/library/ai-chat` (canned keyword matching only — no live RAG), `/library/my-library`.
- **Milestone 7 (AI Virtual Lab — 7 Screens + Live Ohm's Law Simulator):**
  - `/virtual-lab` — Dashboard with live action-derived progress
  - `/virtual-lab/experiments` — Searchable/filterable configurable pilot templates synced live with `/admin/virtual-lab`
  - `/virtual-lab/experiment/[id]` — Aim, theory, apparatus, procedure, safety notes, expected outcome, and sample viva questions (non-Ohm experiments honestly marked Preview Only)
  - `/virtual-lab/simulator/ohms-law` — Genuinely calculated `I = V / R` & `P = V × I` simulator with synchronized keyboard sliders + numeric inputs, strict safe-range validation (`0–24 V`, `1–1000 Ω`), live SVG circuit schematic, ammeter/voltmeter readouts, live V–I curve graph, and `Record Observation Row`
  - `/virtual-lab/observations` — Observation table, bar chart, inline delete confirmation, and working CSV export
  - `/virtual-lab/reports` — Generated demo lab report with `.TXT` download & Print support
  - `/virtual-lab/progress` — Progress derived strictly from actual actions (`0%` → `100%`) with **Reset Lab Demo**
  - Access: Student, Faculty, Admin (`Parent` receives Access Denied)

## Running Locally

```bash
npm install
npm run dev        # Start development server
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint check
npm run build      # Production build
```

*(On Windows PowerShell with restricted script execution policy, use `npm.cmd` instead of `npm`.)*

## Milestones

- [x] Milestone 1: Foundation, design tokens, fonts, shared layout, responsive navigation, reusable components
- [x] Milestone 2: Demo authentication, role selection, role-aware navigation, route shells
- [x] Milestone 3: Public website (7 main screens)
- [x] Milestone 4: Student portal (12 screens) and parent portal (6 screens)
- [x] Milestone 5: Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [x] Milestone 6: AI Digital Library interface (6 screens), sample PDF viewer, and canned sample AI chat
- [x] Milestone 7: AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`)
- [ ] Milestone 8: English/Malayalam localization and mobile refinement
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment
