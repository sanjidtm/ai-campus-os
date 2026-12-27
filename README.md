# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context (`PILOT-EE`, placeholder code).

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data. All authentication and route guards in Phase 1 are **demo-only client-side routing**, not production authorization.

## Current Status — Milestone 6 Complete (64 Routes)

- **Milestone 1 (Foundation):** Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, brand tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`), light/dark themes, `Inter` & `Noto Sans Malayalam` fonts, responsive layout shell, reusable UI primitives, EN/ML foundation, configurable pilot settings, and PWA manifest.
- **Milestone 2 (Demo Auth & Role Shells):** `/login`, `/select-role`, `/forgot-password`, `/reset-password`, fictional `@demo.edu` identities, non-sensitive `DemoSessionProvider`, role-aware navigation, and protected Virtual Lab shell.
- **Milestone 3 (Public Website — 7 Screens):** `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact` with dedicated `PublicShell`, abstract SVG hero visual, filters/search, and validated demo enquiry form.
- **Milestone 4 (Student & Parent Portals — 18 Screens):** 12 Student screens (`/student/*`) and 6 Parent screens (`/parent/*`, linked to `DEMO-EE-001` only).
- **Milestone 5 (Faculty & Central Admin Portals — 21 Screens):** 9 Faculty screens (`/faculty/*`) and 12 Admin screens (`/admin/*`) with live demo CRUD & inline delete confirmation.
- **Milestone 6 (AI Digital Library — 6 Screen Templates):**
  - `/library` — Library Dashboard / Search Home
  - `/library/catalogue` — Catalogue with search (including chapter titles) & filters (`subject`, `semester`, `type`, `language`), synced live with `/admin/library` metadata
  - `/library/book/[id]` — Resource detail, chapters/TOC, bookmark & reading list toggles
  - `/library/pdf-viewer` — Interactive Sample PDF Viewer using **original sample prototype pages only** (page nav, zoom, in-document search, bookmark page, demo page notes)
  - `/library/ai-chat` — Clearly labelled **canned/demo** keyword-matching chat with clickable sample citations & honest fallback for unknown questions (**no live AI, RAG, or vector search**)
  - `/library/my-library` — Bookmarks, bookmarked pages, reading history/progress, reading list, and page notes with **Reset Library Demo**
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

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/MILESTONES.md](docs/MILESTONES.md)
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md)
- [docs/BLUEPRINT.md](docs/BLUEPRINT.md)
- [docs/ANTIGRAVITY_PROMPT.md](docs/ANTIGRAVITY_PROMPT.md)

## Milestones

- [x] Milestone 1: Foundation, design tokens, fonts, shared layout, responsive navigation, reusable components
- [x] Milestone 2: Demo authentication, role selection, role-aware navigation, route shells
- [x] Milestone 3: Public website (7 main screens)
- [x] Milestone 4: Student portal (12 screens) and parent portal (6 screens)
- [x] Milestone 5: Faculty portal (9 screens) and central admin portal (12 screens) with demo CRUD
- [x] Milestone 6: AI Digital Library interface (6 screens), sample PDF viewer, and canned sample AI chat
- [ ] Milestone 7: Virtual Lab and working Ohm's Law simulator
- [ ] Milestone 8: English/Malayalam localization and mobile refinement
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment
