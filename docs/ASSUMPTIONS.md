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

## Known Limitations at Milestone 4

- **Single Shared Fictional Student & Parent Link:** All 18 Milestone 4 screens read from `src/data/portal-demo-data.ts` (`demo-student-01` / `DEMO-EE-001` linked to `demo-parent-01`). Subjects, codes (`EE-DEMO-401`–`405`), credits, timetable slots, exam dates, diagnostic scores, demo bands, leave entries, and notices are strictly fictional placeholders.
- **No Real Payments:** `/parent/fees` shows demo statuses only (`paid_demo`, `due_demo`, `upcoming_demo`) with no official amounts, no card/bank inputs, and visibly disabled payment buttons (`Demo Only — Payments Disabled`).
- **Sample AI Assistant Only:** `/student/ai-assistant` returns deterministic canned template replies derived from the browser demo store — no live AI model, PDF retrieval, RAG, or external API calls.
- **Non-Sensitive Local Persistence:** Only fictional demo mutations (`studyGoalNote`, `preferredStudySlot`, `reminderEnabled`, assignment notes/statuses, leave requests, read notification IDs, parent demo messages, and assistant chat log) are stored under `ai-campus-os.portal-state`. **Reset Demo Data** restores the seed dataset cleanly.
- **Client-side demo auth only:** Route guards and session checks remain client-side UX simulations — **not** production authorization (Phase 2 requires Supabase Auth + PostgreSQL RLS).
- **Faculty, Admin, AI Library & Virtual Lab remain shells:** Protected routes for Milestones 5–7 intentionally remain Milestone 2 shells.
- **Partial Malayalam coverage:** Portal navigation, headers, role badges, and shared chrome translate cleanly between EN and ML; detailed body copy across all 63 screens lands in Milestone 8.
- **No offline service worker yet:** `manifest.ts` and metadata are configured for PWA readiness without premature caching.
