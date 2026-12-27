# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context.

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data.

## Phase 1 scope

- Public college website
- Student portal
- Parent portal (linked fictional student only)
- Faculty portal
- Central admin portal
- AI workspace: AI Assistant, AI Digital Library, and AI Virtual Lab
- English and Malayalam UI
- Responsive desktop, tablet, and mobile web; PWA-ready direction
- 63 main screen templates in the full blueprint

Phase 1 does **not** include production authentication, real records, real payments, official university ERP integration, biometric/RFID attendance, production AI APIs, or live RAG.

## Planned stack

- Next.js App Router
- React + TypeScript (strict mode)
- Tailwind CSS + shadcn/ui or equivalent accessible components
- Lucide icons
- Recharts
- React Hook Form + Zod
- Zustand where shared client state is useful
- English/Malayalam localization
- Typed mock data and service interfaces, ready to replace with Supabase + PostgreSQL in Phase 2

## Development workflow

This repository is the bridge between Muse and Google Antigravity:

1. Muse prepares requirements, documentation, reviews, and fixes.
2. Antigravity clones this repository and implements one approved milestone at a time.
3. Changes are committed and pushed back to GitHub.
4. Muse reviews the pushed result before the next milestone begins.

Start with [docs/ANTIGRAVITY_PROMPT.md](docs/ANTIGRAVITY_PROMPT.md) and implement **Milestone 1 only** first.

## Milestones

- [ ] Milestone 1: Foundation, design tokens, fonts, shared layout, responsive navigation, reusable components
- [ ] Milestone 2: Demo authentication, role selection, role-aware navigation, route shells
- [ ] Milestone 3: Public website
- [ ] Milestone 4: Student and parent portals
- [ ] Milestone 5: Faculty and admin portals with demo CRUD
- [ ] Milestone 6: AI Library interface and sample chat
- [ ] Milestone 7: Virtual Lab and working Ohm's Law simulator
- [ ] Milestone 8: English/Malayalam localization and mobile refinement
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment

## Demo accounts (fictional)

- `student@demo.edu`
- `parent@demo.edu`
- `faculty@demo.edu`
- `admin@demo.edu`

These are prototype identities only, not real institutional accounts.

## Source blueprint

The detailed source document is `AI_Campus_OS_Phase1_Blueprint_and_Antigravity_Prompt.pdf` (Version 1.0, 28 December 2026). A working summary is in [docs/BLUEPRINT.md](docs/BLUEPRINT.md).
