# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation & Shared System — Completed (approved)
## Milestone 2: Demo Authentication & Role Shells — Completed (approved)
## Milestone 3: Public Website (7 Main Screens) — Completed (approved)
## Milestone 4: Student Portal (12 Screens) & Parent Portal (6 Screens) — Completed (approved)
## Milestone 5: Faculty Portal (9 Screens) & Central Admin Portal (12 Screens) — Completed (approved)
## Milestone 6: AI Digital Library (6 Main Screen Templates) — Completed (approved)
## Milestone 7: AI Virtual Lab (7 Main Screen Templates) & Ohm's Law Simulator — Completed (approved)

## Milestone 8: Full English/Malayalam Localization & Mobile/Tablet Refinement
**Status:** Completed (awaiting review & approval before Milestone 9)

- [x] Pull latest `origin/main` and re-read documentation
- [x] Build modular typed EN/ML dictionary architecture (`src/i18n/dictionaries/modules/{shared,auth,public,student,parent,faculty,admin,library,virtual-lab}.ts`) merged into `en.ts` / `ml.ts` with compile-time parity
- [x] Add `tf(key, vars)` template interpolation helper in `src/i18n/use-locale.tsx`
- [x] Add localized error codes to `src/lib/ohms-law.ts` while preserving existing string errors
- [x] Localize shared chrome & primitives (`AppShell`, `PublicShell`, `SidebarNav`, `LanguageToggle`, `ConfirmDeleteButton`, `NotFound`, `RouteGuard`, `PortalShellView`, `ArchitectureView`, `DesignSystemShowcase`, `CampusHeroVisual`)
- [x] Localize all 8 feature modules: Public Website (7), Authentication (4), Student Portal (12), Parent Portal (6), Faculty Portal (9), Admin Portal (12), AI Digital Library (6), AI Virtual Lab (7 + 2 SVG components)
- [x] Add `ResponsiveTableRegion` (`role="region"`, keyboard focusable, accessible label) for dense data tables
- [x] Refine Malayalam typography (`Noto Sans Malayalam`, body line-height `1.6`, headings `1.35`), mobile input sizing (`text-base sm:text-sm`), badge/header wrapping, `overflow-x-clip`, mobile drawer `Reset Demo`, and `PublicShell` `xl:` desktop-nav breakpoint fix (`1024×768` overlap resolved)
- [x] Update `src/config/site.ts` (`0.8.0` / Milestone 8) and `src/config/navigation.ts`
- [x] Run type-check, lint, production build (70 routes), and interactive EN/ML + responsive QA (`360px`, `390px`, `768px`, `1024px`, `1280px`)
- [x] Document localization coverage and intentionally untranslated demo/sample content in `docs/ASSUMPTIONS.md`
- [x] Commit and push to `main`

## Remaining Milestone (Do Not Start Until Approved)

- [ ] **Milestone 9:** Final QA, hydration warning investigation, bug fixing, final documentation, and preview deployment
