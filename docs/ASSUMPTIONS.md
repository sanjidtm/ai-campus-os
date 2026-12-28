# AI Campus OS — Assumptions & Unresolved Institution-Specific Data

> **DEMO MODE:** Everything in Phase 1 uses fictional placeholder data and configurable defaults. No official institutional facts, real staff names, logos, policies, or regulations have been fabricated.

## Working Assumptions (Phase 1)

1. **Single Pilot Department:** The Electrical Department is modeled as the initial configurable pilot department via `src/config/institution.ts`. No department code, intake count, or accreditation claim is asserted as official.
2. **Prototype-Only Architecture:** Phase 1 runs fully in the browser with typed mock data and local UI preferences (`localStorage`). No external database, payment gateway, official ERP, biometric/RFID feed, or live AI/RAG API is connected.
3. **No Real Personal Data:** All demo personas (`student@demo.edu`, `parent@demo.edu`, `faculty@demo.edu`, `admin@demo.edu`) are strictly fictional.
4. **Original Placeholder Branding:** The geometric SVG icon in `src/app/icon.svg` is an original placeholder monogram created strictly for this prototype and must not be mistaken for the official emblem of the University of Calicut or the Institute of Engineering and Technology.
5. **Plain Understandable Malayalam Terminology:** Malayalam UI text uses respectful, plain wording suitable for a college platform rather than inventing official institutional Malayalam policy terms. Technical acronyms, formulas, units, codes, and email addresses remain unchanged for clarity.
6. **PWA Scope:** Web app manifest, theme colors, viewport config, and scalable SVG icon are configured. Offline service worker caching is deferred until after preview deployment QA to prevent stale caches.
7. **Node.js Version:** Installed via `winget` (`OpenJS.NodeJS.LTS` → Node.js `v26.15.1`, npm `11.21.3`). On Windows PowerShell with restricted script execution policy, use `npm.cmd` instead of `npm`.

## Localization Coverage Summary (Milestone 8)

All 8 modules (70 App Router routes covering all 63 main blueprint screen areas) share modular typed EN/ML dictionaries under `src/i18n/dictionaries/modules/`:

| Module | Dictionary File | Translated Scope |
| --- | --- | --- |
| Shared Shell & Foundation | `modules/shared.ts` | Header, sidebar, mobile drawer, demo banner, footer, 404, delete confirm, status pills, table ARIA labels, Architecture & Design System |
| Authentication | `modules/auth.ts` | Login, Select Role, Forgot/Reset Password, RouteGuard access-denied, PortalShellView, validation & success alerts |
| Public Website | `modules/public.ts` | Home, About, Departments, Academics, Faculty Directory, Events, Contact form, inline validation errors, hero visual footer |
| Student Portal | `modules/student.ts` | All 12 screens including KPIs, filters, tables, forms, leave validation, AI demo disclaimer, chart ARIA labels |
| Parent Portal | `modules/parent.ts` | All 6 screens including scoped link notice, fee status disabled button, notices, faculty message validation |
| Faculty Portal | `modules/faculty.ts` | All 9 screens including attendance marking, class/student tables, assignments/materials/marks CRUD, teaching AI demo |
| Central Admin Portal | `modules/admin.ts` | All 12 screens including CRUD forms, inline validation, filter controls, metadata sync notices, settings & reports |
| AI Digital Library | `modules/library.ts` | All 6 screens including search/filters, empty states, sample PDF viewer toolbar/search/notes, canned AI chat disclaimer/citations, My Library |
| AI Virtual Lab | `modules/virtual-lab.ts` | All 7 screens + Ohm's Law SVG schematic & V–I curve chart, localized validation errors (`0`, negative, empty, out-of-range), CSV/TXT/Print reports, progress checklist |
| Editorial Public Website (M8.1) | `modules/editorial.ts` | Redesigned header/dropdowns, hero, 12 homepage sections (incl. Research/Campus Life/Admissions demo sections), footer, and inner-page banner strings |

Exact EN/ML key parity is enforced at compile time via `Record<keyof typeof modEn, string>`. Language preference persists solely in `localStorage` under `ai-campus-os.locale`, updates `<html lang="en|ml">`, and never resets demo data, logs out the user, or changes the current route.

### Intentionally Untranslated Content

To avoid misrepresenting fictional records or technical source content, the following items intentionally remain in their authored language/notation:
- **Fictional user/student/faculty names, register codes, and email addresses** (e.g., `DEMO-EE-001`, `PILOT-EE`, `student@demo.edu`)
- **Placeholder subject codes, room labels, and sample course/event record text** sourced from `src/data/*.ts`
- **Original sample Library document body text & canned AI prompt/answer strings** (surrounding viewer chrome, buttons, search, notes, disclaimers, citations, and empty states are localized)
- **Virtual Lab experiment authored theory/procedure/viva text and `.TXT`/CSV export column headers** (surrounding instructions, simulator UI, validation errors, schematic labels, report headings, and progress checklist are localized)
- **Technical formulas, symbols, and units** (`I = V / R`, `P = V × I`, `V`, `Ω`, `A`, `mA`, `W`, `mW`, `PILOT-EE`)
- **Architecture layer notes & unresolved checklist items** describing internal file paths (`src/app/**`, `src/services/**`)

## Unresolved Institution-Specific Data (Required Before Phase 2 / Pilot Launch)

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
| Official Malayalam Copy | Institution-approved Malayalam naming for departments, programmes, and official circulars |

## Known Limitations at Milestone 8

- **Educational Prototype Only:** Auth guards, fees, AI chats, and the Ohm's Law simulator remain browser-side Phase 1 demos — never production auth, real payments, live RAG, or certified lab equipment.
- **Intermittent React Hydration Warning (`#418`):** Browser QA noted an intermittent `Minified React error #418` when reloading authenticated portal routes with persisted `localStorage` state (also observed once in Milestone 5); scheduled for root-cause cleanup in Milestone 9 QA.
- **Untranslated Authored Demo Prose:** See *Intentionally Untranslated Content* above.
- **Windows / OneDrive build note:** OneDrive can occasionally create conflict files inside `.next` or stale client manifests after changing `"use client"` boundaries; clearing `.next\server`, `.next\static`, `.next\types`, `.next\diagnostics`, and `.next\cache\webpack` resolves it cleanly.
- **No offline service worker yet:** `manifest.ts` and metadata are configured without premature caching.
