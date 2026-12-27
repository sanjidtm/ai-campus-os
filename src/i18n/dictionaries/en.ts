export const enDictionary = {
  "common.demoMode": "DEMO MODE",
  "common.demoNotice":
    "Fictional demo environment only — no real student, staff, payment, or official university records.",
  "common.resetPreferences": "Reset Demo",
  "common.resetConfirmed": "Demo preferences reset to defaults.",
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
  "common.milestoneLabel": "Milestone 1 · Foundation",
  "common.activeSection": "Foundation (Active)",
  "common.plannedSection": "Upcoming Milestones",

  "nav.overview": "Foundation Overview",
  "nav.designSystem": "Design System",
  "nav.architecture": "Architecture & Plan",
  "nav.auth": "Demo Authentication",
  "nav.publicSite": "Public Website",
  "nav.studentPortal": "Student Portal",
  "nav.parentPortal": "Parent Portal",
  "nav.facultyPortal": "Faculty Portal",
  "nav.adminPortal": "Admin Portal",
  "nav.aiLibrary": "AI Digital Library",
  "nav.virtualLab": "AI Virtual Lab",

  "overview.eyebrow": "Phase 1 · Milestone 1 Foundation",
  "overview.title": "AI Campus OS",
  "overview.subtitle":
    "One Campus. One Platform. Complete Automation. Shared frontend foundation for the Institute of Engineering and Technology, University of Calicut.",
  "overview.ctaDesignSystem": "Explore Design System",
  "overview.ctaArchitecture": "View Architecture & 63-Screen Plan",
  "overview.statMilestones": "Milestone Progress",
  "overview.statScreens": "Planned Main Screens",
  "overview.statLanguages": "Supported Languages",
  "overview.statPilot": "Pilot Department",
  "overview.foundationTitle": "What Milestone 1 Delivers",
  "overview.foundationDesc":
    "Verified core layout, brand tokens, accessible UI primitives, English/Malayalam infrastructure, and clean service boundaries.",
  "overview.pilotTitle": "Configurable Pilot Configuration",
  "overview.pilotDesc":
    "Institution details and department context are loaded from a single config module — no hardcoded official facts.",
  "overview.roadmapTitle": "Strict Milestone Roadmap",
  "overview.roadmapDesc":
    "Only Milestone 1 is implemented now. Milestones 2–9 stay locked until approved.",

  "footer.disclaimer":
    "Phase 1 interactive frontend prototype using fictional placeholder data only. Original geometric mark — not an official university logo.",
} as const;

export type TranslationKey = keyof typeof enDictionary;
export type Dictionary = Record<TranslationKey, string>;
