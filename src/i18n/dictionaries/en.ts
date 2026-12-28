import { sharedEn } from "./modules/shared";
import { authEn } from "./modules/auth";
import { publicEn } from "./modules/public";
import { studentEn } from "./modules/student";
import { parentEn } from "./modules/parent";
import { facultyEn } from "./modules/faculty";
import { adminEn } from "./modules/admin";
import { libraryEn } from "./modules/library";
import { virtualLabEn } from "./modules/virtual-lab";
import { editorialEn } from "./modules/editorial";

export const enDictionary = {
  ...sharedEn,
  ...authEn,
  ...publicEn,
  ...studentEn,
  ...parentEn,
  ...facultyEn,
  ...adminEn,
  ...libraryEn,
  ...virtualLabEn,
  ...editorialEn,
  "common.demoMode": "DEMO MODE",
  "common.demoNotice":
    "Fictional demo environment only — no real student, staff, payment, or official university records.",
  "common.resetPreferences": "Reset Demo",
  "common.resetConfirmed": "Demo session and preferences reset.",
  "common.switchThemeLight": "Switch to light theme",
  "common.switchThemeDark": "Switch to dark theme",
  "common.openMenu": "Open navigation menu",
  "common.closeMenu": "Close navigation menu",
  "common.collapseSidebar": "Collapse sidebar",
  "common.expandSidebar": "Expand sidebar",
  "common.pilotContext": "Pilot Context",
  "common.configurable": "Configurable",
  "common.completed": "Completed",
  "common.inProgress": "In Progress",
  "common.planned": "Planned",
  "common.milestoneLabel": "Milestone 8 · Localization & Mobile Polish",
  "common.activeSection": "Foundation & Public",
  "common.authSection": "Demo Authentication",
  "common.rolePortalSection": "Your Demo Portals",
  "common.plannedSection": "Protected Shells & Roadmap",
  "common.signIn": "Demo Login",
  "common.signOut": "Sign Out",
  "common.switchRole": "Select Role",
  "common.signedOut": "Signed out",
  "common.activeRole": "Active Role",

  "role.student": "Student",
  "role.parent": "Parent",
  "role.faculty": "Faculty",
  "role.admin": "Admin",

  "publicNav.home": "Home",
  "publicNav.about": "About",
  "publicNav.departments": "Departments",
  "publicNav.academics": "Academics",
  "publicNav.faculty": "Faculty",
  "publicNav.events": "Events",
  "publicNav.contact": "Contact",

  "home.eyebrow": "Configurable Smart Campus Prototype · Phase 1",
  "home.title": "One Campus. One Platform. Complete Automation.",
  "home.subtitle":
    "An interactive frontend prototype uniting public campus information, student, parent, faculty, and admin portals with AI Library and Virtual Lab workspaces — starting with the configurable Electrical Department pilot.",
  "home.ctaLogin": "Try Demo Login",
  "home.ctaRole": "Select Demo Role",
  "home.ctaDepartments": "Explore Departments",
  "home.pillarsTitle": "Unified Campus Ecosystem",
  "home.pillarsSubtitle":
    "Designed as one modular Next.js platform supporting desktop, tablet, and mobile web in English and Malayalam.",
  "home.pilotTitle": "Pilot Department Spotlight",
  "home.eventsTitle": "Recent Demo Events & Notices",
  "home.eventsSubtitle":
    "Sample items from shared typed demo data — clearly fictional placeholders.",
  "home.viewAllEvents": "View all events",

  "about.title": "About AI Campus OS",
  "about.subtitle":
    "A unified Phase 1 prototype envisioned for the Institute of Engineering and Technology, University of Calicut — built transparently with fictional placeholder data.",

  "departments.title": "Departments & Pilot Scope",
  "departments.subtitle":
    "The Electrical Department serves as the single configurable pilot context while additional departments remain ready for future phases.",

  "academics.title": "Academics & Programmes",
  "academics.subtitle":
    "Configurable placeholder templates outlining how semesters, courses, labs, and shared attendance formulas are structured across the platform.",

  "faculty.title": "Faculty Directory (Demo)",
  "faculty.subtitle":
    "Searchable directory built exclusively with clearly labelled fictional demo profiles — no real staff identities are used.",

  "events.title": "Events & Announcements",
  "events.subtitle":
    "Filterable demo events, workshops, and platform notices sourced from shared typed mock data.",

  "contact.title": "Contact & Demo Enquiry",
  "contact.subtitle":
    "Placeholder campus contact information and a validated demo enquiry form. No real enquiries are transmitted or stored in Phase 1.",

  "auth.demoGuardNotice":
    "Demo-only client-side routing — not production authorization. Real apps must enforce access server-side with Supabase Auth and PostgreSQL RLS.",
  "auth.redirectingToLogin": "Redirecting to Demo Sign In...",
  "auth.signInRequiredTitle": "Demo sign-in required",
  "auth.signInRequiredDesc":
    "This protected route shell requires an active fictional demo session.",
  "auth.accessDeniedTitle": "Access Denied (Demo Guard)",
  "auth.accessDeniedDesc":
    "Your current fictional demo role does not have access to this portal shell.",
  "auth.returnToMyPortal": "Return to My Portal",
  "auth.noPasswordStored":
    "No passwords, tokens, secrets, API keys, or real personal data are ever stored in localStorage.",

  "nav.overview": "Public Home",
  "nav.designSystem": "Design System",
  "nav.architecture": "Architecture & Plan",
  "nav.login": "Demo Login",
  "nav.selectRole": "Select Role",
  "nav.forgotPassword": "Forgot Password",
  "nav.resetPassword": "Reset Password",
  "nav.auth": "Demo Authentication",
  "nav.publicSite": "Public Website",
  "nav.studentPortal": "Student Portal",
  "nav.parentPortal": "Parent Portal",
  "nav.facultyPortal": "Faculty Portal",
  "nav.adminPortal": "Admin Portal",
  "nav.aiLibrary": "AI Digital Library",
  "nav.virtualLab": "AI Virtual Lab",

  "studentNav.dashboard": "Dashboard",
  "studentNav.profile": "Profile",
  "studentNav.attendance": "Attendance",
  "studentNav.timetable": "Timetable",
  "studentNav.subjects": "Subjects",
  "studentNav.assignments": "Assignments",
  "studentNav.materials": "Study Materials",
  "studentNav.examinations": "Examinations",
  "studentNav.results": "Results",
  "studentNav.leave": "Leave Requests",
  "studentNav.notifications": "Notifications",
  "studentNav.aiAssistant": "AI Assistant (Demo)",

  "parentNav.dashboard": "Dashboard",
  "parentNav.attendance": "Linked Attendance",
  "parentNav.performance": "Performance",
  "parentNav.fees": "Fees Status (Demo)",
  "parentNav.notices": "Notices",
  "parentNav.messages": "Faculty Messages",

  "facultyNav.dashboard": "Dashboard",
  "facultyNav.classes": "My Classes",
  "facultyNav.attendance": "Mark Attendance",
  "facultyNav.timetable": "Timetable",
  "facultyNav.students": "Students",
  "facultyNav.assignments": "Assignments",
  "facultyNav.materials": "Study Materials",
  "facultyNav.marksExams": "Marks & Exams",
  "facultyNav.aiAssistant": "AI Teaching Demo",

  "adminNav.dashboard": "Dashboard",
  "adminNav.users": "Users",
  "adminNav.students": "Students",
  "adminNav.faculty": "Faculty",
  "adminNav.departments": "Departments",
  "adminNav.coursesSubjects": "Courses & Subjects",
  "adminNav.attendance": "Attendance Overview",
  "adminNav.timetable": "Timetable",
  "adminNav.examinations": "Examinations",
  "adminNav.library": "Library Meta (Demo)",
  "adminNav.virtualLab": "Virtual Lab Meta",
  "adminNav.settingsReports": "Settings & Reports",

  "libraryNav.home": "Library Home",
  "libraryNav.catalogue": "Catalogue",
  "libraryNav.pdfViewer": "Sample PDF Viewer",
  "libraryNav.aiChat": "Sample AI Chat",
  "libraryNav.myLibrary": "My Library",

  "labNav.home": "Virtual Lab Home",
  "labNav.experiments": "Experiments",
  "labNav.ohmsLaw": "Ohm's Law Sim",
  "labNav.observations": "Observations",
  "labNav.reports": "Lab Reports",
  "labNav.progress": "Progress",

  "overview.eyebrow": "Phase 1 · Foundation",
  "overview.title": "AI Campus OS",
  "overview.subtitle":
    "One Campus. One Platform. Complete Automation. Shared frontend foundation for the Institute of Engineering and Technology, University of Calicut.",
  "overview.ctaDesignSystem": "Explore Design System",
  "overview.ctaArchitecture": "View Architecture & 63-Screen Plan",
  "overview.statMilestones": "Milestone Progress",
  "overview.statScreens": "Planned Main Screens",
  "overview.statLanguages": "Supported Languages",
  "overview.statPilot": "Pilot Department",
  "overview.foundationTitle": "Foundation & Auth Progress",
  "overview.foundationDesc":
    "Shared layout, brand tokens, accessible UI primitives, demo auth, and role shells.",
  "overview.pilotTitle": "Configurable Pilot Configuration",
  "overview.pilotDesc":
    "Institution details and department context are loaded from a single config module — no hardcoded official facts.",
  "overview.roadmapTitle": "Strict Milestone Roadmap",
  "overview.roadmapDesc":
    "Milestones 1–3 are implemented now. Milestones 4–9 stay locked until approved.",

  "footer.disclaimer":
    "Phase 1 interactive frontend prototype using fictional placeholder data only. Original geometric mark — not an official university logo.",
} as const;

export type TranslationKey = keyof typeof enDictionary;
export type Dictionary = Record<TranslationKey, string>;
