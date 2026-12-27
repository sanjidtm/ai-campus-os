# AI Campus OS — Phase 1 Blueprint Summary

Source: `AI_Campus_OS_Phase1_Blueprint_and_Antigravity_Prompt.pdf`, Version 1.0, 28 December 2026.

## Product

- Institution context: Institute of Engineering and Technology, University of Calicut
- Pilot: one department, Electrical Department as configurable pilot context
- Platform: responsive web, mobile/tablet support, PWA-ready direction
- Languages: English and Malayalam
- Phase 1: interactive frontend prototype with fictional demo data
- Phase 2: Supabase + PostgreSQL backend and real authentication
- Later: RAG Library, AI services, validated Virtual Lab integrations

Do not hardcode unverified institutional facts. Department name, code, courses, semesters, subjects, and faculty assignments must be configurable.

## Portals and screen count

| Area | Main screens |
| --- | ---: |
| Public Website | 7 |
| Authentication | 4 |
| Student Portal | 12 |
| Parent Portal | 6 |
| Faculty Portal | 9 |
| Admin Portal | 12 |
| AI Digital Library | 6 |
| AI Virtual Lab | 7 |
| **Total** | **63** |

## Core requirements

- Students: dashboard, profile, attendance, timetable, subjects, assignments, materials, examinations, results, leave, notifications, AI assistant.
- Parents: only the verified linked fictional student's attendance, performance, fees demo status, notices, and faculty communication demo.
- Faculty: classes, attendance marking, timetable, students, assignments, materials, marks/exams, AI teaching assistant demo.
- Admin: users, students, faculty, departments, courses/subjects, attendance, timetable, examinations, library, virtual lab, settings/reports, demo CRUD.
- AI Library: browse/filter resources, sample PDF viewer, saved resources, admin metadata demo, clearly labelled sample AI chat with sample citations. No live RAG claim in Phase 1.
- Virtual Lab: catalogue, experiment details, simulation workspace, AI lab assistant demo, report, history. At least one genuinely calculated Ohm's Law simulator: `I = V / R`, with invalid/zero resistance validation.

Attendance percentage must be derived from shared demo data:

```text
Attendance % = (Present Classes / Total Conducted Classes) x 100
```

## Design system

- Primary navy: `#102A43`
- Teal: `#236B61`
- Light background: `#F4F7FA`
- Gold accent: `#D6A84F`
- English font: Inter
- Malayalam font: Noto Sans Malayalam
- Light and dark themes
- Desktop: left sidebar + top header + content
- Mobile: compact header, collapsible navigation, touch-friendly cards

## Architecture rules

- One Next.js application with modular portals; do not create separate projects per role.
- Separate routes, feature modules, shared UI, services, data, types, and localization.
- Keep page components thin; domain logic belongs in feature/service layers.
- Typed interfaces for all demo entities.
- Data-access abstraction so mock services can later be replaced by Supabase.
- Phase 1 role navigation is a demo only. Production authorization must be server-side with database policies/RLS.
- Persist only non-sensitive demo preferences/mutations in localStorage. Never store passwords, secrets, API keys, or real personal data there.
- Provide Reset Demo Data.

## Route prefixes

```text
/ /about /departments /academics /faculty-directory /events /contact
/login /select-role
/student/* /parent/* /faculty/* /admin/*
/library /library/browse /library/document/[id] /library/chat /library/saved /library/admin
/virtual-lab /virtual-lab/catalogue /virtual-lab/experiment/[id]
/virtual-lab/simulation/[id] /virtual-lab/assistant
/virtual-lab/report/[id] /virtual-lab/history
/ai-assistant /profile /settings
```

## Acceptance criteria

- All listed routes load; no dead buttons or broken links.
- Demo login routes each role to the correct dashboard.
- Forms validate with field-level feedback.
- Demo CRUD updates UI and persists where intended.
- English/Malayalam switching works on key screens.
- Desktop, tablet, and mobile layouts are usable.
- Library browsing and sample PDF viewer work.
- AI chat is clearly labelled demo unless a real backend is connected.
- Ohm's Law simulator updates current when voltage/resistance changes.
- Parent demo sees only linked student data.
- Reset Demo Data restores the original sample state.
- No critical console errors, real student data, production credentials, or secret keys.
