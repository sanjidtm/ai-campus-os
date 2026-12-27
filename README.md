# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context (`PILOT-EE`, placeholder code).

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data.

## Current Status — Milestone 1 Complete

Milestone 1 delivers the project foundation inside a single Next.js App Router application:

- Strict TypeScript, Tailwind CSS v4, and ESLint setup
- Brand design tokens (`#102A43` navy, `#236B61` teal, `#F4F7FA` light background, `#D6A84F` gold accent) with persistent light & dark themes
- `Inter` (English) and `Noto Sans Malayalam` fonts via `next/font/google`
- Shared responsive shell: desktop collapsible left sidebar + sticky top header, mobile compact header + accessible slide-over navigation drawer
- Reusable accessible UI primitives (`Button`, `Badge`, `Card`, `Input`, `Label`, `Textarea`, `Select`, `Switch`, `Separator`, `Skeleton`, `Alert`) and shared blocks (`DemoModeBanner`, `PageHeader`, `StatCard`, `SectionCard`, `EmptyState`, `LanguageToggle`, `ThemeToggle`, `StatusPill`, `BrandMark`)
- Typed English/Malayalam dictionary foundation (`en` / `ml`) and safe preference storage
- Configurable pilot settings (`src/config/institution.ts`), typed domain entities (`src/types/`), and Supabase-ready service interfaces (`src/services/interfaces.ts`)
- PWA-ready web manifest (`src/app/manifest.ts`) and original placeholder SVG icon (`src/app/icon.svg`)
- Live Milestone 1 routes:
  - `/` — Foundation overview
  - `/design-system` — Interactive design tokens & reusable component showcase
  - `/architecture` — Modular architecture, 63-screen blueprint map, and unresolved institution data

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

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Modular architecture, layering rules, and route plan
- [docs/MILESTONES.md](docs/MILESTONES.md) — Strict milestone checklist and review workflow
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md) — Assumptions, unresolved institution-specific data, and known limitations
- [docs/BLUEPRINT.md](docs/BLUEPRINT.md) — Phase 1 blueprint summary
- [docs/ANTIGRAVITY_PROMPT.md](docs/ANTIGRAVITY_PROMPT.md) — Milestone execution prompt

## Milestones

- [x] Milestone 1: Foundation, design tokens, fonts, shared layout, responsive navigation, reusable components
- [ ] Milestone 2: Demo authentication, role selection, role-aware navigation, route shells
- [ ] Milestone 3: Public website
- [ ] Milestone 4: Student and parent portals
- [ ] Milestone 5: Faculty and admin portals with demo CRUD
- [ ] Milestone 6: AI Library interface and sample chat
- [ ] Milestone 7: Virtual Lab and working Ohm's Law simulator
- [ ] Milestone 8: English/Malayalam localization and mobile refinement
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment

## Demo Accounts (Fictional — Reserved for Milestone 2)

- `student@demo.edu`
- `parent@demo.edu`
- `faculty@demo.edu`
- `admin@demo.edu`

These are prototype identities only, not real institutional accounts.
