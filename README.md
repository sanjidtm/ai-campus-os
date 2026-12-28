# AI Campus OS

**One Campus. One Platform. Complete Automation.**

AI Campus OS is a Phase 1 interactive frontend prototype of an AI-powered smart campus management platform for the Institute of Engineering and Technology, University of Calicut. The Electrical Department is the configurable pilot context (`PILOT-EE`, placeholder code).

> **DEMO MODE:** This prototype uses fictional demo data only. It must not contain real student, parent, faculty, credential, payment, or production data. All authentication and route guards in Phase 1 are **demo-only client-side routing**, not production authorization.

## Current Status — Milestone 8.1 Complete (70 Routes · Editorial Public Redesign)

All 63 main blueprint screen areas are implemented across 70 Next.js App Router routes with full English/Malayalam UI localization and refined mobile/tablet responsiveness:

- **Milestone 1 (Foundation):** Design tokens (`#102A43`, `#236B61`, `#F4F7FA`, `#D6A84F`), light/dark themes, `Inter` & `Noto Sans Malayalam` fonts, responsive layout shell, reusable UI primitives, PWA manifest.
- **Milestone 2 (Demo Auth & Role Shells):** `/login`, `/select-role`, `/forgot-password`, `/reset-password`, fictional `@demo.edu` identities, non-sensitive `DemoSessionProvider`, role-aware navigation & guards.
- **Milestone 3 (Public Website — 7 Screens):** `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact`.
- **Milestone 4 (Student & Parent Portals — 18 Screens):** 12 Student screens (`/student/*`) and 6 Parent screens (`/parent/*`, linked to `DEMO-EE-001` only).
- **Milestone 5 (Faculty & Central Admin Portals — 21 Screens):** 9 Faculty screens (`/faculty/*`) and 12 Admin screens (`/admin/*`) with live demo CRUD.
- **Milestone 6 (AI Digital Library — 6 Screens):** `/library`, `/library/catalogue`, `/library/book/[id]`, `/library/pdf-viewer`, `/library/ai-chat` (canned keyword matching only — no live RAG), `/library/my-library`.
- **Milestone 7 (AI Virtual Lab — 7 Screens + Live Ohm's Law Simulator):** `/virtual-lab`, `/virtual-lab/experiments`, `/virtual-lab/experiment/[id]`, `/virtual-lab/simulator/ohms-law` (`I = V / R`, `P = V × I`), `/virtual-lab/observations`, `/virtual-lab/reports`, `/virtual-lab/progress`.
- **Milestone 8 (Full EN/ML Localization & Mobile/Tablet Refinement):**
  - Modular typed dictionaries under `src/i18n/dictionaries/modules/*.ts` merged into `en.ts` and `ml.ts` with compile-time exact key parity (`Record<keyof typeof modEn, string>`) and `{var}` template interpolation (`tf()`).
  - Full UI localization across all 8 modules: navigation, headings, descriptions, buttons, form labels, placeholders, validation errors, feedback alerts, table headers, filters, empty states, inline delete confirmations, status pills, chart labels, SVG schematics, and ARIA accessibility labels.
  - Persistent non-sensitive language preference (`ai-campus-os.locale`) updating `<html lang="en|ml">` without resetting demo data, logging out, or changing route.
  - Malayalam typography refinement (`Noto Sans Malayalam`, comfortable line height `1.6` body / `1.35` headings), `text-base sm:text-sm` form inputs (prevents iOS auto-zoom), `overflow-x-clip` shell containers, accessible horizontally scrollable `ResponsiveTableRegion` wrappers, wrapping badges/headers, mobile-drawer `Reset Demo`, and responsive `PublicShell` navbar breakpoint tuned (`xl:`) so `1024×768` Malayalam stays completely overlap-free.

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
- **Milestone 8.1 (Public Website Editorial Redesign):**
  - Redesigned ONLY the 7 public routes (`/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact`) with a Stanford-inspired editorial university visual language (strictly scoped via `.public-editorial` — Student/Parent/Faculty/Admin portals, AI Digital Library, and AI Virtual Lab keep their navy/teal workspace tokens unchanged).
  - Academic burgundy/cardinal (`#8C1515`), warm alabaster (`#FAF9F6`), espresso-charcoal (`#1F1C18`), and restrained gold (`#B8862E`) palette with dark-mode balance, `Source Serif 4` display headings, `Inter` body text, and `Noto Sans Malayalam` for Malayalam.
  - Original placeholder `IET` monogram (`src/components/public/iet-monogram.tsx`) and multi-layer CSS/SVG architectural & academic artwork (`src/components/public/editorial-artwork.tsx`) — zero external stock photos, copyrighted assets, or official logos.
  - Transparent-to-frosted-solid fixed university navbar with accessible dropdowns (existing routes and homepage anchors only), animated mobile drawer, slim `DEMO MODE` + EN/ML + theme utility strip, and comprehensive 5-column university footer.
  - 12-section cinematic homepage (Hero with parallax & scroll cue, University Introduction, Discover IET, Academic Departments, Research & Innovation demo showcase, Campus Life demo showcase, animated blueprint Statistics counters, Latest News & Events, AI Digital Library, AI Virtual Lab, Admissions CTA placeholder, Footer).
  - Lightweight `IntersectionObserver` scroll-reveal & `rAF` counter motion system (`src/components/public/editorial-motion.tsx`) with full `prefers-reduced-motion` support.
- [x] Milestone 8: Full English/Malayalam localization coverage and mobile/tablet refinement
- [x] Milestone 8.1: Editorial Public Website Redesign (7 public screens)
- [ ] Milestone 9: QA, bug fixing, documentation, preview deployment
