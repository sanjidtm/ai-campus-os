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

export const ACTIVE_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "overview",
    labelKey: "nav.overview",
    href: "/",
    icon: "Globe",
    status: "completed",
    milestone: 3,
    exactMatch: true,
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

const LIBRARY_NAV_ITEMS: readonly NavItem[] = [
  { id: "lib-home", labelKey: "libraryNav.home", href: "/library", icon: "Library", status: "completed", milestone: 6, exactMatch: true },
  { id: "lib-cat", labelKey: "libraryNav.catalogue", href: "/library/catalogue", icon: "BookOpen", status: "completed", milestone: 6 },
  { id: "lib-pdf", labelKey: "libraryNav.pdfViewer", href: "/library/pdf-viewer", icon: "FileText", status: "completed", milestone: 6 },
  { id: "lib-chat", labelKey: "libraryNav.aiChat", href: "/library/ai-chat", icon: "Bot", status: "completed", milestone: 6, badge: "Demo" },
  { id: "lib-my", labelKey: "libraryNav.myLibrary", href: "/library/my-library", icon: "Bookmark", status: "completed", milestone: 6 },
];

const VIRTUAL_LAB_NAV_ITEMS: readonly NavItem[] = [
  { id: "vl-home", labelKey: "labNav.home", href: "/virtual-lab", icon: "FlaskConical", status: "completed", milestone: 7, exactMatch: true },
  { id: "vl-exp", labelKey: "labNav.experiments", href: "/virtual-lab/experiments", icon: "BookOpen", status: "completed", milestone: 7 },
  { id: "vl-ohm", labelKey: "labNav.ohmsLaw", href: "/virtual-lab/simulator/ohms-law", icon: "BarChart3", status: "completed", milestone: 7, badge: "Live" },
  { id: "vl-obs", labelKey: "labNav.observations", href: "/virtual-lab/observations", icon: "ClipboardList", status: "completed", milestone: 7 },
  { id: "vl-rep", labelKey: "labNav.reports", href: "/virtual-lab/reports", icon: "FileText", status: "completed", milestone: 7 },
  { id: "vl-prog", labelKey: "labNav.progress", href: "/virtual-lab/progress", icon: "Award", status: "completed", milestone: 7 },
];

const STUDENT_PORTAL_ITEMS: readonly NavItem[] = [
  { id: "st-dash", labelKey: "studentNav.dashboard", href: "/student", icon: "LayoutDashboard", status: "completed", milestone: 4, exactMatch: true },
  { id: "st-profile", labelKey: "studentNav.profile", href: "/student/profile", icon: "User", status: "completed", milestone: 4 },
  { id: "st-att", labelKey: "studentNav.attendance", href: "/student/attendance", icon: "CalendarCheck", status: "completed", milestone: 4 },
  { id: "st-tt", labelKey: "studentNav.timetable", href: "/student/timetable", icon: "CalendarDays", status: "completed", milestone: 4 },
  { id: "st-sub", labelKey: "studentNav.subjects", href: "/student/subjects", icon: "BookOpen", status: "completed", milestone: 4 },
  { id: "st-asg", labelKey: "studentNav.assignments", href: "/student/assignments", icon: "ClipboardList", status: "completed", milestone: 4 },
  { id: "st-mat", labelKey: "studentNav.materials", href: "/student/materials", icon: "FileText", status: "completed", milestone: 4 },
  { id: "st-ex", labelKey: "studentNav.examinations", href: "/student/examinations", icon: "BookOpenCheck", status: "completed", milestone: 4 },
  { id: "st-res", labelKey: "studentNav.results", href: "/student/results", icon: "Award", status: "completed", milestone: 4 },
  { id: "st-lv", labelKey: "studentNav.leave", href: "/student/leave", icon: "CalendarOff", status: "completed", milestone: 4 },
  { id: "st-ntf", labelKey: "studentNav.notifications", href: "/student/notifications", icon: "Bell", status: "completed", milestone: 4 },
  { id: "st-ai", labelKey: "studentNav.aiAssistant", href: "/student/ai-assistant", icon: "Bot", status: "completed", milestone: 4, badge: "Demo" },
  ...LIBRARY_NAV_ITEMS,
  ...VIRTUAL_LAB_NAV_ITEMS,
];

const PARENT_PORTAL_ITEMS: readonly NavItem[] = [
  { id: "pr-dash", labelKey: "parentNav.dashboard", href: "/parent", icon: "LayoutDashboard", status: "completed", milestone: 4, exactMatch: true },
  { id: "pr-att", labelKey: "parentNav.attendance", href: "/parent/attendance", icon: "CalendarCheck", status: "completed", milestone: 4 },
  { id: "pr-perf", labelKey: "parentNav.performance", href: "/parent/performance", icon: "BarChart3", status: "completed", milestone: 4 },
  { id: "pr-fees", labelKey: "parentNav.fees", href: "/parent/fees", icon: "Wallet", status: "completed", milestone: 4, badge: "Demo" },
  { id: "pr-ntf", labelKey: "parentNav.notices", href: "/parent/notices", icon: "Bell", status: "completed", milestone: 4 },
  { id: "pr-msg", labelKey: "parentNav.messages", href: "/parent/messages", icon: "MessageSquare", status: "completed", milestone: 4 },
];

const FACULTY_PORTAL_ITEMS: readonly NavItem[] = [
  { id: "fc-dash", labelKey: "facultyNav.dashboard", href: "/faculty", icon: "LayoutDashboard", status: "completed", milestone: 5, exactMatch: true },
  { id: "fc-cls", labelKey: "facultyNav.classes", href: "/faculty/classes", icon: "BookOpen", status: "completed", milestone: 5 },
  { id: "fc-att", labelKey: "facultyNav.attendance", href: "/faculty/attendance", icon: "CalendarCheck", status: "completed", milestone: 5 },
  { id: "fc-tt", labelKey: "facultyNav.timetable", href: "/faculty/timetable", icon: "CalendarDays", status: "completed", milestone: 5 },
  { id: "fc-stu", labelKey: "facultyNav.students", href: "/faculty/students", icon: "Users", status: "completed", milestone: 5 },
  { id: "fc-asg", labelKey: "facultyNav.assignments", href: "/faculty/assignments", icon: "ClipboardList", status: "completed", milestone: 5 },
  { id: "fc-mat", labelKey: "facultyNav.materials", href: "/faculty/materials", icon: "FileText", status: "completed", milestone: 5 },
  { id: "fc-me", labelKey: "facultyNav.marksExams", href: "/faculty/marks-exams", icon: "Award", status: "completed", milestone: 5 },
  { id: "fc-ai", labelKey: "facultyNav.aiAssistant", href: "/faculty/ai-assistant", icon: "Bot", status: "completed", milestone: 5, badge: "Demo" },
  ...LIBRARY_NAV_ITEMS,
  ...VIRTUAL_LAB_NAV_ITEMS,
];

const ADMIN_PORTAL_ITEMS: readonly NavItem[] = [
  { id: "ad-dash", labelKey: "adminNav.dashboard", href: "/admin", icon: "LayoutDashboard", status: "completed", milestone: 5, exactMatch: true },
  { id: "ad-usr", labelKey: "adminNav.users", href: "/admin/users", icon: "ShieldCheck", status: "completed", milestone: 5 },
  { id: "ad-stu", labelKey: "adminNav.students", href: "/admin/students", icon: "GraduationCap", status: "completed", milestone: 5 },
  { id: "ad-fac", labelKey: "adminNav.faculty", href: "/admin/faculty", icon: "Users", status: "completed", milestone: 5 },
  { id: "ad-dep", labelKey: "adminNav.departments", href: "/admin/departments", icon: "Building2", status: "completed", milestone: 5 },
  { id: "ad-sub", labelKey: "adminNav.coursesSubjects", href: "/admin/courses-subjects", icon: "BookOpen", status: "completed", milestone: 5 },
  { id: "ad-att", labelKey: "adminNav.attendance", href: "/admin/attendance", icon: "CalendarCheck", status: "completed", milestone: 5 },
  { id: "ad-tt", labelKey: "adminNav.timetable", href: "/admin/timetable", icon: "CalendarDays", status: "completed", milestone: 5 },
  { id: "ad-ex", labelKey: "adminNav.examinations", href: "/admin/examinations", icon: "BookOpenCheck", status: "completed", milestone: 5 },
  { id: "ad-lib", labelKey: "adminNav.library", href: "/admin/library", icon: "Library", status: "completed", milestone: 5, badge: "Meta" },
  { id: "ad-lab", labelKey: "adminNav.virtualLab", href: "/admin/virtual-lab", icon: "FlaskConical", status: "completed", milestone: 5, badge: "Meta" },
  { id: "ad-set", labelKey: "adminNav.settingsReports", href: "/admin/settings-reports", icon: "Settings", status: "completed", milestone: 5 },
  ...LIBRARY_NAV_ITEMS,
  ...VIRTUAL_LAB_NAV_ITEMS,
];

const PORTAL_NAV_BY_ROLE: Record<DemoRole, readonly NavItem[]> = {
  student: STUDENT_PORTAL_ITEMS,
  parent: PARENT_PORTAL_ITEMS,
  faculty: FACULTY_PORTAL_ITEMS,
  admin: ADMIN_PORTAL_ITEMS,
};

export function getRoleNavItems(role: DemoRole): readonly NavItem[] {
  return PORTAL_NAV_BY_ROLE[role];
}

export const PLANNED_NAV_ITEMS: readonly NavItem[] = [
  { id: "student-portal", labelKey: "nav.studentPortal", href: "/student", icon: "GraduationCap", status: "completed", milestone: 4, badge: "M4" },
  { id: "parent-portal", labelKey: "nav.parentPortal", href: "/parent", icon: "Users", status: "completed", milestone: 4, badge: "M4" },
  { id: "faculty-portal", labelKey: "nav.facultyPortal", href: "/faculty", icon: "BookOpenCheck", status: "completed", milestone: 5, badge: "M5" },
  { id: "admin-portal", labelKey: "nav.adminPortal", href: "/admin", icon: "Building2", status: "completed", milestone: 5, badge: "M5" },
  { id: "ai-library", labelKey: "nav.aiLibrary", href: "/library", icon: "Library", status: "completed", milestone: 6, badge: "M6" },
  { id: "virtual-lab", labelKey: "nav.virtualLab", href: "/virtual-lab", icon: "FlaskConical", status: "completed", milestone: 7, badge: "M7" },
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
    status: "completed",
    description: "Dashboard, profile, attendance, timetable, subjects, assignments, materials, exams, results, leave, notifications & demo AI assistant.",
  },
  {
    id: "area-parent",
    name: "Parent Portal",
    routePrefix: "/parent/*",
    milestone: 4,
    screenCount: 6,
    status: "completed",
    description: "Linked fictional student dashboard, attendance, performance, fees demo status, notices & faculty communication demo.",
  },
  {
    id: "area-faculty",
    name: "Faculty Portal",
    routePrefix: "/faculty/*",
    milestone: 5,
    screenCount: 9,
    status: "completed",
    description: "Assigned classes, attendance marking, timetable, students, assignments, materials, marks/exams CRUD & teaching AI demo.",
  },
  {
    id: "area-admin",
    name: "Central Admin Portal",
    routePrefix: "/admin/*",
    milestone: 5,
    screenCount: 12,
    status: "completed",
    description: "Demo CRUD for users, students, faculty, departments, courses/subjects, attendance overview, timetable, exams, library/lab metadata & reports.",
  },
  {
    id: "area-library",
    name: "AI Digital Library",
    routePrefix: "/library, /library/catalogue, /library/book/[id], /library/pdf-viewer, /library/ai-chat, /library/my-library",
    milestone: 6,
    screenCount: 6,
    status: "completed",
    description: "Catalogue search/filters, resource details, original sample PDF viewer, canned sample AI chat with citations, and My Library persistence.",
  },
  {
    id: "area-lab",
    name: "AI Virtual Lab",
    routePrefix: "/virtual-lab, /virtual-lab/experiments, /virtual-lab/experiment/[id], /virtual-lab/simulator/ohms-law, /virtual-lab/observations, /virtual-lab/reports, /virtual-lab/progress",
    milestone: 7,
    screenCount: 7,
    status: "completed",
    description: "Configurable catalogue, instructions, working Ohm's Law simulator (I = V / R), observation CSV export, reports & live progress tracking.",
  },
];

export const MILESTONES: readonly MilestoneSummary[] = [
  { id: 1, title: "Foundation & Shared System", scope: "Project setup, design tokens, fonts, themes, responsive layout shell, reusable components, docs.", status: "completed" },
  { id: 2, title: "Demo Auth & Role Navigation", scope: "Demo login, role selector, forgot/reset password, non-sensitive session context, role-aware nav, protected shells.", status: "completed", screensCount: 4 },
  { id: 3, title: "Public Website", scope: "7 public pages covering home, about, pilot department, academics, fictional faculty directory, events, and contact.", status: "completed", screensCount: 7 },
  { id: 4, title: "Student & Parent Portals", scope: "12 student screens and 6 parent screens backed by one shared fictional dataset and Reset Demo Data.", status: "completed", screensCount: 18 },
  { id: 5, title: "Faculty & Admin Portals", scope: "9 faculty screens and 12 admin screens with client-side demo CRUD and validation.", status: "completed", screensCount: 21 },
  { id: 6, title: "AI Digital Library", scope: "6 screens including catalogue filters, original sample PDF viewer, canned sample AI chat with citations, and My Library.", status: "completed", screensCount: 6 },
  { id: 7, title: "AI Virtual Lab", scope: "7 screens including a calculated Ohm's Law simulator (I = V / R) with zero-resistance validation, CSV observations & reports.", status: "completed", screensCount: 7 },
  { id: 8, title: "Localization & Mobile Refinement", scope: "Full English/Malayalam coverage across all 8 modules and responsive tablet/mobile polish.", status: "completed" },
  { id: 9, title: "QA, Docs & Preview Deployment", scope: "Final QA pass, bug fixes, documentation, and preview deployment readiness.", status: "planned" },
];
