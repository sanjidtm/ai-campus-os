export const enDictionary = {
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
  "common.milestoneLabel": "Milestone 2 · Demo Auth & Role Shells",
  "common.activeSection": "Foundation",
  "common.authSection": "Demo Authentication",
  "common.rolePortalSection": "Your Demo Portals",
  "common.plannedSection": "Protected Shells & Roadmap",
  "common.signIn": "Sign In",
  "common.signOut": "Sign Out",
  "common.switchRole": "Switch Role",
  "common.signedOut": "Signed out",
  "common.activeRole": "Active Role",

  "role.student": "Student",
  "role.parent": "Parent",
  "role.faculty": "Faculty",
  "role.admin": "Admin",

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

  "nav.overview": "Foundation Overview",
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

  "overview.eyebrow": "Phase 1 · Milestone 2 Active",
  "overview.title": "AI Campus OS",
  "overview.subtitle":
    "One Campus. One Platform. Complete Automation. Shared frontend foundation and demo role navigation for the Institute of Engineering and Technology, University of Calicut.",
  "overview.ctaDesignSystem": "Explore Design System",
  "overview.ctaArchitecture": "View Architecture & 63-Screen Plan",
  "overview.statMilestones": "Milestone Progress",
  "overview.statScreens": "Planned Main Screens",
  "overview.statLanguages": "Supported Languages",
  "overview.statPilot": "Pilot Department",
  "overview.foundationTitle": "Foundation & Auth Progress",
  "overview.foundationDesc":
    "Milestone 1 foundation plus Milestone 2 demo authentication, role selection, role-aware navigation, and protected route shells.",
  "overview.pilotTitle": "Configurable Pilot Configuration",
  "overview.pilotDesc":
    "Institution details and department context are loaded from a single config module — no hardcoded official facts.",
  "overview.roadmapTitle": "Strict Milestone Roadmap",
  "overview.roadmapDesc":
    "Only Milestones 1 and 2 are implemented now. Milestones 3–9 stay locked until approved.",

  "footer.disclaimer":
    "Phase 1 interactive frontend prototype using fictional placeholder data only. Original geometric mark — not an official university logo.",
} as const;

export type TranslationKey = keyof typeof enDictionary;
export type Dictionary = Record<TranslationKey, string>;
