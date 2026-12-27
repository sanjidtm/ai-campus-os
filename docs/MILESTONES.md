# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation, Design Tokens, Fonts, Shared Layout, Navigation & Reusable Components
**Status:** Completed (approved)

- [x] Pull latest `origin/main` and review `README.md`, `docs/BLUEPRINT.md`, and `docs/ANTIGRAVITY_PROMPT.md`
- [x] Create architecture summary (`docs/ARCHITECTURE.md`), milestone tracker (`docs/MILESTONES.md`), and assumptions log (`docs/ASSUMPTIONS.md`)
- [x] Scaffold single Next.js App Router project with strict TypeScript & Tailwind CSS
- [x] Configure design tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`) with light and dark themes
- [x] Configure `Inter` and `Noto Sans Malayalam` fonts via `next/font/google`
- [x] Build configurable pilot context, typed domain interfaces, and Phase 2 Supabase-ready service interfaces
- [x] Build English/Malayalam i18n dictionary foundation and preference switcher
- [x] Build responsive shared layout: desktop collapsible sidebar + top header, mobile compact header + accessible drawer
- [x] Build reusable UI primitives and shared components
- [x] Add Milestone 1 routes (`/`, `/design-system`, `/architecture`, `not-found`) and PWA-ready manifest/icon
- [x] Run app, type-check, lint, and production build; commit and push to `main`

## Milestone 2: Demo Authentication, Role Selection, Role-Aware Navigation & Route Shells
**Status:** Completed (awaiting review & approval before Milestone 3)

- [x] Pull latest `origin/main` and re-read documentation
- [x] Build four demo authentication screens: `/login`, `/select-role`, `/forgot-password`, and `/reset-password`
- [x] Restrict demo accounts to fictional identities only: `student@demo.edu`, `parent@demo.edu`, `faculty@demo.edu`, `admin@demo.edu`
- [x] Validate login, forgot-password, and reset-password forms with field-level feedback and clear password memory on submit
- [x] Build typed `DemoSessionProvider` & `IDemoAuthService` storing only non-sensitive fictional account/role identifiers in `localStorage` (no passwords, tokens, secrets, API keys, or real personal data)
- [x] Add logout and Reset Demo controls clearing session and local UI preferences
- [x] Build role-aware sidebar, top header, and mobile navigation for Student, Parent, Faculty, and Admin
- [x] Build protected client-side route shells for `/student`, `/parent`, `/faculty`, `/admin`, `/library`, and `/virtual-lab`
- [x] Redirect unauthenticated users to `/login?next=...` and display clear Access Denied (Demo Guard) state for cross-role access
- [x] Clearly label all auth/guards as demo-only client-side routing, not production authorization
- [x] Verify English/Malayalam shell labels, light/dark themes, keyboard accessibility, mobile responsiveness, and zero dead links
- [x] Run app and interactively test all 4 demo roles, redirects, access-denied guards, logout, reset, type-check, lint, and production build
- [x] Update documentation, commit, and push to `main`

## Remaining Milestones (Do Not Start Until Approved)

- [ ] **Milestone 3:** Public website (7 main screens)
- [ ] **Milestone 4:** Student portal (12 screens) and parent portal (6 screens, linked fictional student only)
- [ ] **Milestone 5:** Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [ ] **Milestone 6:** AI Digital Library interface (6 screens), sample PDF viewer, and clearly labelled sample AI chat with sample citations
- [ ] **Milestone 7:** AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`) with validation
- [ ] **Milestone 8:** Full English/Malayalam localization coverage and mobile/tablet refinement
- [ ] **Milestone 9:** QA, accessibility sweep, bug fixing, final documentation, and preview deployment
