# AI Campus OS — Architecture Summary

> **Status:** Milestone 1 (Foundation) · **Mode:** DEMO MODE (fictional demo data only)

## Overview

AI Campus OS is built as **one single Next.js App Router application** housing modular portals and AI workspaces behind shared design tokens, navigation shells, localization, and typed service interfaces. Separate projects per role are intentionally avoided so that all portals share a single source of truth.

## Technology Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js (App Router) | Single app, thin route pages |
| UI Runtime | React + TypeScript (`strict: true`) | Zero implicit `any` |
| Styling | Tailwind CSS + CSS Custom Properties | Light & dark themes via class strategy |
| Icons | Lucide React | Consistent stroke-based UI icons |
| Typography | `Inter` + `Noto Sans Malayalam` | Loaded via `next/font/google` |
| State & Data (Planned) | React Context (theme/locale), Zustand where needed, React Hook Form + Zod, Recharts | Added incrementally as milestones need them |
| Persistence (Phase 1) | `localStorage` for non-sensitive UI preferences and future demo mutations only | Never stores passwords, secrets, API keys, or real personal data |
| Backend (Phase 2 target) | Supabase + PostgreSQL + RLS | Mock service interfaces isolate all data access |

## Directory Structure

```text
src/
├── app/                      # Next.js App Router routes (thin wrappers only)
│   ├── layout.tsx            # Root layout, fonts, ThemeProvider, LocaleProvider, AppShell
│   ├── globals.css           # Tailwind v4 theme tokens & light/dark CSS variables
│   ├── manifest.ts           # PWA web app manifest
│   ├── icon.svg              # Original geometric placeholder brand mark
│   ├── page.tsx              # Milestone 1 Foundation overview
│   ├── design-system/        # Interactive UI & token showcase
│   ├── architecture/         # Architecture, 63-screen plan, and pilot config view
│   └── not-found.tsx         # Branded 404 page
├── components/
│   ├── ui/                   # Accessible reusable UI primitives (Button, Card, Badge, Input, etc.)
│   ├── shared/               # Cross-app blocks (DemoModeBanner, ThemeToggle, LanguageToggle, StatCard, etc.)
│   └── layout/               # AppShell, Desktop Sidebar, TopHeader, Mobile Navigation Drawer
├── config/                   # Configurable institution, pilot department, site, and navigation metadata
├── features/
│   └── foundation/           # Milestone 1 feature views (kept separate from route pages)
├── i18n/                     # English (`en`) and Malayalam (`ml`) dictionaries & locale provider
├── lib/                      # Pure helpers (`cn`, attendance formula helper)
├── services/                 # Typed service interfaces (Supabase-ready) & safe demo-storage helpers
└── types/                    # Shared TypeScript interfaces for UI and domain entities
```

## Layering Rules

1. **Thin Routes:** Files in `src/app/**/page.tsx` compose metadata and a feature component; domain logic does not live inside route files.
2. **Configurable Pilot Context:** Institution name, department name, code, courses, semesters, subjects, and faculty assignments are isolated in `src/config/institution.ts` and typed entities — never scattered as hardcoded facts.
3. **Service Abstraction:** `src/services/interfaces.ts` defines async repository/service contracts so Phase 2 can replace demo implementations with Supabase/PostgreSQL without rewriting UI components.
4. **Strict Demo Safety:**
   - Phase 1 always displays a visible **DEMO MODE** banner/indicator.
   - No production authentication, real payments, official ERP integrations, biometric/RFID attendance, live RAG, or production AI APIs exist in Phase 1.
   - Client-side storage handles only non-sensitive UI preferences (and future fictional demo mutations), paired with a **Reset Demo** control.
   - Production authorization must always be enforced server-side with database policies (RLS).

## Planned Route Architecture (63 Main Screen Templates)

| Area | Planned Prefix / Routes | Target Milestone | Main Screens |
| --- | --- | --- | ---: |
| Public Website | `/`, `/about`, `/departments`, `/academics`, `/faculty-directory`, `/events`, `/contact` | Milestone 3 | 7 |
| Authentication | `/login`, `/select-role` (+ forgot/reset flows) | Milestone 2 | 4 |
| Student Portal | `/student/*` | Milestone 4 | 12 |
| Parent Portal | `/parent/*` | Milestone 4 | 6 |
| Faculty Portal | `/faculty/*` | Milestone 5 | 9 |
| Admin Portal | `/admin/*` | Milestone 5 | 12 |
| AI Digital Library | `/library`, `/library/browse`, `/library/document/[id]`, `/library/chat`, `/library/saved`, `/library/admin` | Milestone 6 | 6 |
| AI Virtual Lab | `/virtual-lab`, `/virtual-lab/catalogue`, `/virtual-lab/experiment/[id]`, `/virtual-lab/simulation/[id]`, `/virtual-lab/assistant`, `/virtual-lab/report/[id]`, `/virtual-lab/history` | Milestone 7 | 7 |
| **Total** | | | **63** |

Shared utility routes (`/ai-assistant`, `/profile`, `/settings`) will be introduced in their respective milestones.

## Design System Tokens

| Token | Hex / Value | Usage |
| --- | --- | --- |
| Primary Navy | `#102A43` | Brand primary, dark header/sidebar accents, primary CTAs |
| Secondary Teal | `#236B61` | Interactive highlights, academic/success accents |
| Light Background | `#F4F7FA` | Main light-mode app canvas |
| Restrained Gold | `#D6A84F` | Subtle badges, pilot/demo callouts, active highlights |
| English Font | `Inter` | Default sans-serif typography |
| Malayalam Font | `Noto Sans Malayalam` | Applied automatically when locale is `ml` or for Malayalam text |
| Themes | Light & Dark | Persistent preference with accessible contrast ratios |

## Attendance Formula Standard

All future portals will derive attendance percentage from shared conducted-class records:

```text
Attendance % = (Present Classes / Total Conducted Classes) × 100
```

The reusable pure helper lives in `src/lib/attendance.ts` with zero-conducted-class protection.
