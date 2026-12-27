# Antigravity Prompt — AI Campus OS

Copy the prompt below into Google Antigravity after cloning this repository. Also add the full source blueprint PDF to the workspace if available, and ask Antigravity to read `README.md` and `docs/BLUEPRINT.md` first.

```text
You are the lead product architect, senior frontend engineer, UI/UX designer,
and QA engineer for AI CAMPUS OS.

First inspect this repository, README.md, docs/BLUEPRINT.md, and the full
blueprint PDF if present. Preserve existing work. Do not start by generating
all portals.

PROJECT
Build a premium, responsive, AI-powered campus management platform prototype
for Institute of Engineering and Technology, University of Calicut. The
Electrical Department is a configurable one-department pilot. Vision:
"One Campus. One Platform. Complete Automation."

Phase 1 is an interactive frontend prototype with fictional demo data only,
in English and Malayalam, for desktop, tablet, and mobile web. Make it
PWA-ready; do not build native apps.

SCOPE BOUNDARY
Do not claim production readiness. Do not connect real student data. Do not
invent official college facts, staff names, logos, policies, or regulations.
Label the app DEMO MODE. Do not implement real payments, official university
integration, biometric/RFID, production authentication, production AI APIs,
or production RAG. Design typed demo services so Supabase/PostgreSQL can
replace them later. Never expose secrets or API keys in client code.

MODULES
One Next.js application containing: Public Website, Student Portal, Parent
Portal, Faculty Portal, Central Admin Portal, and AI Workspace (AI Assistant,
AI Digital Library, AI Virtual Lab). The full blueprint has 63 main screens.

Fictional demo accounts: student@demo.edu, parent@demo.edu,
faculty@demo.edu, admin@demo.edu. Parents see only their linked fictional
student. Faculty see only assigned demo classes. Students must not see other
students' private data.

STACK
Next.js App Router, React, TypeScript strict mode, Tailwind CSS,
shadcn/ui or equivalent accessible components, Lucide icons, Recharts,
React Hook Form + Zod, Zustand where useful, and a clean English/Malayalam
localization structure. Use stable compatible versions and avoid unnecessary
dependencies.

DESIGN
Premium, clean university SaaS. Navy #102A43, teal #236B61, light background
#F4F7FA, restrained gold #D6A84F. Inter for English, Noto Sans Malayalam for
Malayalam. Light/dark themes, accessible contrast, keyboard-friendly controls.
Desktop: left sidebar + top header. Mobile: compact header and collapsible,
touch-friendly navigation. No dead buttons or dead links.

PROCESS — STRICT MILESTONES
Before coding: summarize the architecture, create a milestone checklist,
create/maintain the documentation listed in the blueprint, and list
assumptions and unresolved institution-specific data.

Then implement Milestone 1 ONLY:
project foundation, design tokens, fonts, shared layout, responsive
navigation, and reusable components.

At the end of Milestone 1: run the app, type-check, lint, and build; test
routes and primary interactions; fix blocking errors; update documentation
and the checklist; report completed items, remaining items, and known
limitations. Commit with a clear message. Do not start Milestone 2 until I
approve Milestone 1.
```

## Milestone review instruction

Use this after every milestone:

```text
Milestone review:
1. Summarize files created or changed.
2. Run the app, lint, type-check, and build.
3. Test every route and primary interaction in this milestone.
4. Fix all blocking errors before proceeding.
5. Update the milestone checklist and documentation.
6. List known limitations and assumptions.
Do not start the next milestone until I approve.
```
