# AI Campus OS — Assumptions & Unresolved Institution-Specific Data

> **DEMO MODE:** Everything in Phase 1 uses fictional placeholder data and configurable defaults. No official institutional facts, real staff names, logos, policies, or regulations have been fabricated.

## Working Assumptions (Phase 1)

1. **Single Pilot Department:** The Electrical Department is modeled as the initial configurable pilot department via `src/config/institution.ts`. No department code, intake count, or accreditation claim is asserted as official.
2. **Prototype-Only Architecture:** Phase 1 runs fully in the browser with typed mock data and local UI preferences (`localStorage`). No external database, payment gateway, official ERP, biometric/RFID feed, or live AI/RAG API is connected.
3. **No Real Personal Data:** All future demo personas (`student@demo.edu`, `parent@demo.edu`, `faculty@demo.edu`, `admin@demo.edu`) are strictly fictional.
4. **Original Placeholder Branding:** The geometric SVG icon in `src/app/icon.svg` is an original placeholder monogram created strictly for this prototype and must not be mistaken for the official emblem of the University of Calicut or the Institute of Engineering and Technology.
5. **Localization Scope in Milestone 1:** Milestone 1 ships the typed `en`/`ml` dictionary infrastructure, `Noto Sans Malayalam` font loading, and translated shell/navigation/overview strings. Complete screen-by-screen Malayalam copy across all 63 screens is scheduled for Milestone 8.
6. **PWA Scope:** Milestone 1 establishes the web app manifest, theme colors, viewport config, and scalable SVG icon. Service worker caching/offline strategies can be finalized in a later milestone once portal routes exist (to avoid stale prototype caches during development).
7. **Node.js Version:** Installed via `winget` (`OpenJS.NodeJS.LTS` → Node.js `v26.15.1`, npm `11.21.3`). On Windows PowerShell with restricted script execution policy, use `npm.cmd` instead of `npm`.

## Unresolved Institution-Specific Data (Required Before Phase 2 / Pilot Launch)

These fields must be supplied and verified by the institution before replacing the configurable demo defaults:

| Category | Missing / Unverified Details |
| --- | --- |
| Identity & Branding | Official crest/logo usage approval, approved color guidelines, official college & department codes, official contact address/phone/email |
| Academic Structure | Official program list, regulation scheme/year, semester structure, credit system, subject codes, syllabus PDFs |
| Grading & Attendance | Minimum required attendance percentage, condonation rules, internal/external weightage, GPA/CGPA calculation formula |
| Governance & Roles | Approved role permission matrix, parent-student verification workflow, faculty-to-course assignment rules, HOD/principal approval flows |
| People & Directory | Real faculty names, designations, department emails, office hours (never hardcoded in Phase 1) |
| Calendar & Events | Official academic calendar, exam schedules, holiday list, published event details |
| Fees & Compliance | Fee structure, payment provider approval, data retention policy, privacy/consent notices, institutional hosting & DPDP/security review |
| Library & Virtual Lab | Licensed/faculty-approved study materials for RAG indexing, approved syllabus-aligned lab experiments and validation criteria |

## Known Limitations at Milestone 3

- **Fictional Public Content Only:** Faculty directory profiles (`Faculty Persona A`–`F`), events, notices, programme templates, semester outlines, and placeholder campus contact details are strictly fictional/demo placeholders derived from `src/data/public-demo-data.ts`. No official rankings, accreditations, real staff names, phone numbers, fees, or regulations are claimed.
- **No Real Enquiry Submission:** `/contact` validates fields client-side and clears inputs on submit with a simulated confirmation reference (`DEMO-ENQ-*`); nothing is transmitted or stored.
- **Original Abstract Visual Only:** `CampusHeroVisual` (`src/components/shared/campus-hero-visual.tsx`) and `src/app/icon.svg` are original geometric SVGs — not official logos or photography.
- **Client-side demo auth only:** `/login`, `/select-role`, `/forgot-password`, `/reset-password`, and all protected route guards remain client-side UX simulations — **not** production authentication or authorization. Phase 2 requires server-side auth + Supabase/PostgreSQL RLS.
- **No portal, AI Library, or Virtual Lab features yet:** Protected routes remain Milestone 2 shells until Milestones 4–7.
- **Partial Malayalam copy:** Public navigation, hero, page headings/subtitles, auth labels, and shared shell chrome translate cleanly between EN and ML; detailed body copy across all 63 screens lands in Milestone 8.
- **No offline service worker yet:** `manifest.ts` and metadata are configured for PWA readiness without adding a caching service worker prematurely.
- **Unused M1 component retained:** `src/features/foundation/foundation-overview.tsx` is kept preserved in the repo after `/` transitioned to the Public Website Home (`HomeView`).
