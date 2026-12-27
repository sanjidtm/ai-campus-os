export type Locale = "en" | "ml";

export type ThemeMode = "light" | "dark";

export type DemoRole = "student" | "parent" | "faculty" | "admin";

export type MilestoneStatus = "completed" | "in_progress" | "planned";

export interface NavItem {
  id: string;
  labelKey:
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
    | "nav.virtualLab";
  href: string;
  icon:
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
    | "FlaskConical";
  status: MilestoneStatus;
  milestone: number;
  badge?: string;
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
