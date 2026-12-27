import type { BlueprintArea, MilestoneSummary, NavItem } from "@/types";

/**
 * Active navigation links shipped in Milestone 1.
 * Every route listed here is a live, working page (zero dead links).
 */
export const ACTIVE_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "overview",
    labelKey: "nav.overview",
    href: "/",
    icon: "LayoutDashboard",
    status: "completed",
    milestone: 1,
  },
  {
    id: "design-system",
    labelKey: "nav.designSystem",
    href: "/design-system",
    icon: "Palette",
    status: "completed",
    milestone: 1,
  },
  {
    id: "architecture",
    labelKey: "nav.architecture",
    href: "/architecture",
    icon: "Network",
    status: "completed",
    milestone: 1,
  },
];

/**
 * Planned portal/module entries shown for orientation in the sidebar.
 * Each safely routes to its corresponding blueprint section inside /architecture.
 */
export const PLANNED_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "auth",
    labelKey: "nav.auth",
    href: "/architecture#area-auth",
    icon: "ShieldCheck",
    status: "planned",
    milestone: 2,
    badge: "M2",
  },
  {
    id: "public-site",
    labelKey: "nav.publicSite",
    href: "/architecture#area-public",
    icon: "Globe",
    status: "planned",
    milestone: 3,
    badge: "M3",
  },
  {
    id: "student-portal",
    labelKey: "nav.studentPortal",
    href: "/architecture#area-student",
    icon: "GraduationCap",
    status: "planned",
    milestone: 4,
    badge: "M4",
  },
  {
    id: "parent-portal",
    labelKey: "nav.parentPortal",
    href: "/architecture#area-parent",
    icon: "Users",
    status: "planned",
    milestone: 4,
    badge: "M4",
  },
  {
    id: "faculty-portal",
    labelKey: "nav.facultyPortal",
    href: "/architecture#area-faculty",
    icon: "BookOpenCheck",
    status: "planned",
    milestone: 5,
    badge: "M5",
  },
  {
    id: "admin-portal",
    labelKey: "nav.adminPortal",
    href: "/architecture#area-admin",
    icon: "Building2",
    status: "planned",
    milestone: 5,
    badge: "M5",
  },
  {
    id: "ai-library",
    labelKey: "nav.aiLibrary",
    href: "/architecture#area-library",
    icon: "Library",
    status: "planned",
    milestone: 6,
    badge: "M6",
  },
  {
    id: "virtual-lab",
    labelKey: "nav.virtualLab",
    href: "/architecture#area-lab",
    icon: "FlaskConical",
    status: "planned",
    milestone: 7,
    badge: "M7",
  },
];

export const BLUEPRINT_AREAS: readonly BlueprintArea[] = [
  {
    id: "area-public",
    name: "Public Website",
    routePrefix: "/, /about, /departments, /academics, /faculty-directory, /events, /contact",
    milestone: 3,
    screenCount: 7,
    status: "planned",
    description: "Institutional overview, configurable pilot department info, events, and contact form.",
  },
  {
    id: "area-auth",
    name: "Authentication (Demo)",
    routePrefix: "/login, /select-role",
    milestone: 2,
    screenCount: 4,
    status: "planned",
    description: "Fictional demo sign-in and role selection screens (never production auth).",
  },
  {
    id: "area-student",
    name: "Student Portal",
    routePrefix: "/student/*",
    milestone: 4,
    screenCount: 12,
    status: "planned",
    description: "Dashboard, profile, attendance, timetable, subjects, assignments, materials, exams, results, leave, notifications, AI assistant.",
  },
  {
    id: "area-parent",
    name: "Parent Portal",
    routePrefix: "/parent/*",
    milestone: 4,
    screenCount: 6,
    status: "planned",
    description: "Scoped view of the single linked fictional student's attendance, performance, fees demo status, notices, and communication.",
  },
  {
    id: "area-faculty",
    name: "Faculty Portal",
    routePrefix: "/faculty/*",
    milestone: 5,
    screenCount: 9,
    status: "planned",
    description: "Assigned classes, attendance marking, timetable, students, assignments, materials, marks/exams, and AI teaching demo.",
  },
  {
    id: "area-admin",
    name: "Central Admin Portal",
    routePrefix: "/admin/*",
    milestone: 5,
    screenCount: 12,
    status: "planned",
    description: "Configurable pilot department, users, students, faculty, courses, attendance, timetable, exams, library, lab, settings & demo CRUD.",
  },
  {
    id: "area-library",
    name: "AI Digital Library",
    routePrefix: "/library/*",
    milestone: 6,
    screenCount: 6,
    status: "planned",
    description: "Browse/filter resources, sample PDF viewer, saved items, admin metadata demo, and labelled sample AI chat with citations.",
  },
  {
    id: "area-lab",
    name: "AI Virtual Lab",
    routePrefix: "/virtual-lab/*",
    milestone: 7,
    screenCount: 7,
    status: "planned",
    description: "Experiment catalogue, details, working Ohm's Law simulator (I = V / R), AI lab assistant demo, report, and history.",
  },
];

export const MILESTONES: readonly MilestoneSummary[] = [
  {
    id: 1,
    title: "Foundation & Shared System",
    scope: "Project setup, design tokens, Inter & Noto Sans Malayalam fonts, light/dark themes, responsive layout shell, reusable components, docs.",
    status: "completed",
  },
  {
    id: 2,
    title: "Demo Auth & Role Navigation",
    scope: "Demo login, role selector (student, parent, faculty, admin), role-aware navigation, route shells.",
    status: "planned",
    screensCount: 4,
  },
  {
    id: 3,
    title: "Public Website",
    scope: "7 public pages covering campus overview, pilot department, academics, directory placeholder, events, and contact.",
    status: "planned",
    screensCount: 7,
  },
  {
    id: 4,
    title: "Student & Parent Portals",
    scope: "12 student screens and 6 parent screens scoped strictly to the linked fictional student.",
    status: "planned",
    screensCount: 18,
  },
  {
    id: 5,
    title: "Faculty & Admin Portals",
    scope: "9 faculty screens and 12 admin screens with client-side demo CRUD and validation.",
    status: "planned",
    screensCount: 21,
  },
  {
    id: 6,
    title: "AI Digital Library",
    scope: "6 screens including resource browser, sample PDF viewer, and clearly labelled sample AI chat.",
    status: "planned",
    screensCount: 6,
  },
  {
    id: 7,
    title: "AI Virtual Lab",
    scope: "7 screens including a calculated Ohm's Law simulator (I = V / R) with zero-resistance validation.",
    status: "planned",
    screensCount: 7,
  },
  {
    id: 8,
    title: "Localization & Mobile Refinement",
    scope: "Full English/Malayalam coverage on key screens and responsive tablet/mobile polish.",
    status: "planned",
  },
  {
    id: 9,
    title: "QA, Docs & Preview Deployment",
    scope: "Final QA pass, bug fixes, documentation, and preview deployment readiness.",
    status: "planned",
  },
];
