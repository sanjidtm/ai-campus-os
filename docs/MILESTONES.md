# AI Campus OS — Milestone Checklist

Strict milestone workflow: implement **one milestone at a time**, verify with run/type-check/lint/build, update docs, commit & push, and wait for approval before starting the next milestone.

## Milestone 1: Foundation & Shared System — Completed (approved)
## Milestone 2: Demo Authentication & Role Shells — Completed (approved)
## Milestone 3: Public Website (7 Main Screens) — Completed (approved)
## Milestone 4: Student Portal (12 Screens) & Parent Portal (6 Screens) — Completed (approved)
## Milestone 5: Faculty Portal (9 Screens) & Central Admin Portal (12 Screens) — Completed (approved)

## Milestone 6: AI Digital Library (6 Main Screen Templates)
**Status:** Completed (awaiting review & approval before Milestone 7)

- [x] Pull latest `origin/main` and re-read documentation
- [x] Create typed fictional sample library dataset (`src/types/library.ts`, `src/data/library-demo-data.ts`) with original multi-page prototype documents only (zero copyrighted textbook text or external PDFs)
- [x] Build `LibraryDataProvider` merging original sample books with live Admin `/admin/library` metadata CRUD entries and persisting non-sensitive bookmarks/notes/history/chat in `localStorage` (`ai-campus-os.library-state`)
- [x] Wire `Reset Demo Data` and `Reset Library Demo` to restore original library state
- [x] Build all 6 AI Digital Library screens: `/library`, `/library/catalogue`, `/library/book/[id]`, `/library/pdf-viewer`, `/library/ai-chat`, `/library/my-library`
- [x] Include Sample PDF Viewer page nav, zoom in/out, in-document search, bookmark page, and demo page notes
- [x] Clearly label Sample AI Chat as canned/demo keyword matching (no live AI, RAG, or vector search) with clickable sample citations & honest unknown-question fallback
- [x] Restrict access to Student, Faculty, Admin (Parent receives Access Denied); preserve `/virtual-lab` as Milestone 2 protected shell
- [x] Update role-aware navigation & EN/ML labels for Library screens
- [x] Fix QA findings (`Save Page Note` alert persistence fix; chapter title indexing in catalogue search)
- [x] Run type-check, lint, production build (64 routes), and interactive browser QA across all 13 checks
- [x] Update documentation, commit, and push to `main`

## Remaining Milestones (Do Not Start Until Approved)

- [ ] **Milestone 7:** AI Virtual Lab (7 screens) and working Ohm's Law simulator (`I = V / R`) with validation
- [ ] **Milestone 8:** Full English/Malayalam localization coverage and mobile/tablet refinement
- [ ] **Milestone 9:** QA, accessibility sweep, bug fixing, final documentation, and preview deployment
