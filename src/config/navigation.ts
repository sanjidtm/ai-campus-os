import type { BlueprintArea, DemoRole, MilestoneSummary, NavItem } from "@/types";
import type { TranslationKey } from "@/i18n/dictionaries/en";

export interface PublicNavItem {
  id: string;
  labelKey: Extract<
    TranslationKey,
    | "publicNav.home"
    | "publicNav.about"
    | "publicNav.departments"
    | "publicNav.academics"
    | "publicNav.faculty"
    | "publicNav.events"
    | "publicNav.contact"
  >;
  href: string;
}

/**
 * Primary navigation for the 7 Public Website screens (Milestone 3).
 */
export const PUBLIC_NAV_ITEMS: readonly PublicNavItem[] = [
  { id: "pub-home", labelKey: "publicNav.home", href: "/" },
  { id: "pub-about", labelKey: "publicNav.about", href: "/about" },
  { id: "pub-departments", labelKey: "publicNav.departments", href: "/departments" },
  { id: "pub-academics", labelKey: "publicNav.academics", href: "/academics" },
  { id: "pub-faculty", labelKey: "publicNav.faculty", href: "/faculty-directory" },
  { id: "pub-events", labelKey: "publicNav.events", href: "/events" },
  { id: "pub-contact", labelKey: "publicNav.contact", href: "/contact" },
];

export const PUBLIC_ROUTE_SET = new Set(PUBLIC_NAV_ITEMS.map((item) => item.href));

/**
 * Active Foundation & Public entry routes shown in the internal/portal sidebar.
 */
export const ACTIVE_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "overview",
    labelKey: "nav.overview",
    href: "/",
    icon: "Globe",
    status: "completed",
    milestone: 3,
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
 * Active Demo Authentication routes (Milestone 2).
 */
export const AUTH_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "login",
    labelKey: "nav.login",
    href: "/login",
    icon: "LogIn",
    status: "completed",
    milestone: 2,
  },
  {
    id: "select-role",
    labelKey: "nav.selectRole",
    href: "/select-role",
    icon: "UserCog",
    status: "completed",
    milestone: 2,
  },
  {
    id: "forgot-password",
    labelKey: "nav.forgotPassword",
    href: "/forgot-password",
    icon: "KeyRound",
    status: "completed",
    milestone: 2,
  },
  {
    id: "reset-password",
    labelKey: "nav.resetPassword",
    href: "/reset-password",
    icon: "RefreshCcw",
    status: "completed",
    milestone: 2,
  },
];

/**
 * Role-aware protected route shells (Milestone 2).
 */
const PORTAL_NAV_BY_ROLE: Record<DemoRole, readonly NavItem[]> = {
  student: [
    {
      id: "student-shell",
      labelKey: "nav.studentPortal",
      href: "/student",
      icon: "GraduationCap",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
    {
      id: "library-shell",
      labelKey: "nav.aiLibrary",
      href: "/library",
      icon: "Library",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
    {
      id: "virtual-lab-shell",
      labelKey: "nav.virtualLab",
      href: "/virtual-lab",
      icon: "FlaskConical",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
  ],
  parent: [
    {
      id: "parent-shell",
      labelKey: "nav.parentPortal",
      href: "/parent",
      icon: "Users",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
  ],
  faculty: [
    {
      id: "faculty-shell",
      labelKey: "nav.facultyPortal",
      href: "/faculty",
      icon: "BookOpenCheck",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
    {
      id: "library-shell",
      labelKey: "nav.aiLibrary",
      href: "/library",
      icon: "Library",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
    {
      id: "virtual-lab-shell",
      labelKey: "nav.virtualLab",
      href: "/virtual-lab",
      icon: "FlaskConical",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
  ],
  admin: [
    {
      id: "admin-shell",
      labelKey: "nav.adminPortal",
      href: "/admin",
      icon: "Building2",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
    {
      id: "library-shell",
      labelKey: "nav.aiLibrary",
      href: "/library",
      icon: "Library",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
    {
      id: "virtual-lab-shell",
      labelKey: "nav.virtualLab",
      href: "/virtual-lab",
      icon: "FlaskConical",
      status: "completed",
      milestone: 2,
      badge: "Shell",
    },
  ],
};

export function getRoleNavItems(role: DemoRole): readonly NavItem[] {
  return PORTAL_NAV_BY_ROLE[role];
}

/**
 * Guarded route shell shortcuts shown in the internal sidebar when signed out.
 */
export const PLANNED_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "student-portal",
    labelKey: "nav.studentPortal",
    href: "/student",
    icon: "GraduationCap",
    status: "completed",
    milestone: 2,
    badge: "Guard",
  },
  {
    id: "parent-portal",
    labelKey: "nav.parentPortal",
    href: "/parent",
    icon: "Users",
    status: "completed",
    milestone: 2,
    badge: "Guard",
  },
  {
    id: "faculty-portal",
    labelKey: "nav.facultyPortal",
    href: "/faculty",
    icon: "BookOpenCheck",
    status: "completed",
    milestone: 2,
    badge: "Guard",
  },
  {
    id: "admin-portal",
    labelKey: "nav.adminPortal",
    href: "/admin",
    icon: "Building2",
    status: "completed",
    milestone: 2,
    badge: "Guard",
  },
  {
    id: "ai-library",
    labelKey: "nav.aiLibrary",
    href: "/library",
    icon: "Library",
    status: "completed",
    milestone: 2,
    badge: "Guard",
  },
  {
    id: "virtual-lab",
    labelKey: "nav.virtualLab",
    href: "/virtual-lab",
    icon: "FlaskConical",
    status: "completed",
    milestone: 2,
    badge: "Guard",
  },
];

export const BLUEPRINT_AREAS: readonly BlueprintArea[] = [
  {
    id: "area-public",
    name: "Public Website",
    routePrefix: "/, /about, /departments, /academics, /faculty-directory, /events, /contact",
    milestone: 3,
    screenCount: 7,
    status: "completed",
    description: "Institutional overview, configurable pilot department info, fictional faculty directory, demo events, and validated enquiry form.",
  },
  {
    id: "area-auth",
    name: "Authentication (Demo)",
    routePrefix: "/login, /select-role, /forgot-password, /reset-password",
    milestone: 2,
    screenCount: 4,
    status: "completed",
    description: "Fictional demo sign-in, role selection, forgot-password, and reset-password flows (never production auth).",
  },
  {
    id: "area-student",
    name: "Student Portal",
    routePrefix: "/student/*",
    milestone: 4,
    screenCount: 12,
    status: "planned",
    description: "Protected shell active in M2. Dashboard, attendance, timetable, assignments, exams, results, leave & AI assistant in M4.",
  },
  {
    id: "area-parent",
    name: "Parent Portal",
    routePrefix: "/parent/*",
    milestone: 4,
    screenCount: 6,
    status: "planned",
    description: "Protected shell active in M2. Linked fictional student attendance, performance, fees demo & notices in M4.",
  },
  {
    id: "area-faculty",
    name: "Faculty Portal",
    routePrefix: "/faculty/*",
    milestone: 5,
    screenCount: 9,
    status: "planned",
    description: "Protected shell active in M2. Assigned classes, attendance marking, assignments, marks & AI demo in M5.",
  },
  {
    id: "area-admin",
    name: "Central Admin Portal",
    routePrefix: "/admin/*",
    milestone: 5,
    screenCount: 12,
    status: "planned",
    description: "Protected shell active in M2. Pilot department, users, courses, attendance, exams, library & lab CRUD in M5.",
  },
  {
    id: "area-library",
    name: "AI Digital Library",
    routePrefix: "/library/*",
    milestone: 6,
    screenCount: 6,
    status: "planned",
    description: "Protected shell active in M2. Resource browser, sample PDF viewer, saved items & sample AI chat in M6.",
  },
  {
    id: "area-lab",
    name: "AI Virtual Lab",
    routePrefix: "/virtual-lab/*",
    milestone: 7,
    screenCount: 7,
    status: "planned",
    description: "Protected shell active in M2. Catalogue, Ohm's Law simulator (I = V / R), report & history in M7.",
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
    scope: "Demo login, role selector, forgot/reset password screens, non-sensitive session context, role-aware navigation, protected route shells.",
    status: "completed",
    screensCount: 4,
  },
  {
    id: 3,
    title: "Public Website",
    scope: "7 public pages covering home, about, configurable pilot department, academics, fictional faculty directory, demo events, and validated enquiry form.",
    status: "completed",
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
