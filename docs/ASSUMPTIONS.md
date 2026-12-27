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

## Known Limitations at Milestone 2

- **Client-side demo auth only:** `/login`, `/select-role`, `/forgot-password`, `/reset-password`, and all protected route guards are strictly client-side UX simulations — **not** production authentication or authorization. Real security requires Phase 2 server-side auth + RLS.
- **Any 4+ character passphrase accepted in Demo Login:** To avoid hardcoding credentials or secrets, `/login` validates format (`>= 4` chars) against known `@demo.edu` identities without verifying against a backend or storing the passphrase. `/reset-password` enforces `>= 8` chars + match confirmation and clears both inputs on submit.
- **No portal features, Public Website, AI Library, or Virtual Lab features yet:** All six protected routes render Milestone 2 shells showing scope boundaries and planned milestone deliverables only. Features are locked until Milestones 3–7.
- **No offline service worker yet:** `manifest.ts` and metadata are configured for PWA readiness without adding a caching service worker prematurely.
- **Partial Malayalam copy:** Shell, navigation, auth status headers, role labels, and guard disclaimers are localized in EN/ML; complete form-level and screen-by-screen Malayalam copy across all 63 screens lands in Milestone 8.
- **Reset Demo scope:** Clears the fictional demo session (`ai-campus-os.demo-session`) and local UI preferences (`theme`, `locale`). Mock CRUD dataset resets will be added alongside entity data in Milestones 4–5.
- **Raw `localStorage` inspection note:** Automated browser QA verified UI session behavior, sign-out, reset, and zero console errors across all 13 routes; direct `localStorage` key inspection inside the browser sandbox was blocked by tooling constraints, so `src/services/demo-storage.ts` was verified by code inspection to store only `{ accountId, role, email, displayName, signedInAt, isDemoSession }`.
