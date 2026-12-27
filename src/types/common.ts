export type Locale = "en" | "ml";

export type ThemeMode = "light" | "dark";

export type DemoRole = "student" | "parent" | "faculty" | "admin";

export type MilestoneStatus = "completed" | "in_progress" | "planned";

export type NavLabelKey =
  | "nav.overview"
  | "nav.designSystem"
  | "nav.architecture"
  | "nav.login"
  | "nav.selectRole"
  | "nav.forgotPassword"
  | "nav.resetPassword"
  | "nav.publicSite"
  | "nav.auth"
  | "nav.studentPortal"
  | "nav.parentPortal"
  | "nav.facultyPortal"
  | "nav.adminPortal"
  | "nav.aiLibrary"
  | "nav.virtualLab"
  | "studentNav.dashboard"
  | "studentNav.profile"
  | "studentNav.attendance"
  | "studentNav.timetable"
  | "studentNav.subjects"
  | "studentNav.assignments"
  | "studentNav.materials"
  | "studentNav.examinations"
  | "studentNav.results"
  | "studentNav.leave"
  | "studentNav.notifications"
  | "studentNav.aiAssistant"
  | "parentNav.dashboard"
  | "parentNav.attendance"
  | "parentNav.performance"
  | "parentNav.fees"
  | "parentNav.notices"
  | "parentNav.messages"
  | "facultyNav.dashboard"
  | "facultyNav.classes"
  | "facultyNav.attendance"
  | "facultyNav.timetable"
  | "facultyNav.students"
  | "facultyNav.assignments"
  | "facultyNav.materials"
  | "facultyNav.marksExams"
  | "facultyNav.aiAssistant"
  | "adminNav.dashboard"
  | "adminNav.users"
  | "adminNav.students"
  | "adminNav.faculty"
  | "adminNav.departments"
  | "adminNav.coursesSubjects"
  | "adminNav.attendance"
  | "adminNav.timetable"
  | "adminNav.examinations"
  | "adminNav.library"
  | "adminNav.virtualLab"
  | "adminNav.settingsReports"
  | "libraryNav.home"
  | "libraryNav.catalogue"
  | "libraryNav.pdfViewer"
  | "libraryNav.aiChat"
  | "libraryNav.myLibrary"
  | "labNav.home"
  | "labNav.experiments"
  | "labNav.ohmsLaw"
  | "labNav.observations"
  | "labNav.reports"
  | "labNav.progress";

export type NavIconName =
  | "LayoutDashboard"
  | "Palette"
  | "Network"
  | "LogIn"
  | "UserCog"
  | "KeyRound"
  | "RefreshCcw"
  | "Globe"
  | "ShieldCheck"
  | "GraduationCap"
  | "Users"
  | "BookOpenCheck"
  | "Building2"
  | "Library"
  | "FlaskConical"
  | "User"
  | "CalendarCheck"
  | "CalendarDays"
  | "BookOpen"
  | "ClipboardList"
  | "FileText"
  | "Award"
  | "CalendarOff"
  | "Bell"
  | "Bot"
  | "Wallet"
  | "MessageSquare"
  | "BarChart3"
  | "Settings"
  | "Bookmark";

export interface NavItem {
  id: string;
  labelKey: NavLabelKey;
  href: string;
  icon: NavIconName;
  status: MilestoneStatus;
  milestone: number;
  badge?: string;
  exactMatch?: boolean;
}

export interface MilestoneSummary {
  id: number;
  title: string;
  scope: string;
  status: MilestoneStatus;
  screensCount?: number;
}

export interface BlueprintArea {
  id: string;
  name: string;
  routePrefix: string;
  milestone: number;
  screenCount: number;
  status: MilestoneStatus;
  description: string;
}

export interface PilotDepartmentConfig {
  name: string;
  code: string;
  isConfiguredPlaceholder: boolean;
  pilotCohortNote: string;
  sampleSemestersCount: number;
}

export interface InstitutionConfig {
  name: string;
  shortName: string;
  university: string;
  tagline: string;
  pilotDepartment: PilotDepartmentConfig;
  supportedLocales: readonly Locale[];
  demoAccounts: ReadonlyArray<{
    role: DemoRole;
    email: string;
    scopeNote: string;
  }>;
}
