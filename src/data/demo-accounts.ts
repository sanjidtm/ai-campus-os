import type { DemoRole } from "@/types";

export interface DemoAccountRecord {
  id: string;
  role: DemoRole;
  email: string;
  displayName: string;
  shortLabel: string;
  homeRoute: "/student" | "/parent" | "/faculty" | "/admin";
  scopeNote: string;
  accentTone: "navy" | "teal" | "gold";
  accessibleRoutes: readonly string[];
}

/**
 * Strictly fictional demo identities for Phase 1 client-side role switching.
 * Never add real names, real emails, passwords, tokens, or secrets here.
 */
export const DEMO_ACCOUNTS: readonly DemoAccountRecord[] = [
  {
    id: "demo-student-01",
    role: "student",
    email: "student@demo.edu",
    displayName: "Demo Student",
    shortLabel: "Student",
    homeRoute: "/student",
    scopeNote: "Own fictional student records, plus AI Library & Virtual Lab shells.",
    accentTone: "teal",
    accessibleRoutes: ["/student", "/library", "/virtual-lab"],
  },
  {
    id: "demo-parent-01",
    role: "parent",
    email: "parent@demo.edu",
    displayName: "Demo Parent",
    shortLabel: "Parent",
    homeRoute: "/parent",
    scopeNote: "Single linked fictional student portal shell only.",
    accentTone: "gold",
    accessibleRoutes: ["/parent"],
  },
  {
    id: "demo-faculty-01",
    role: "faculty",
    email: "faculty@demo.edu",
    displayName: "Demo Faculty",
    shortLabel: "Faculty",
    homeRoute: "/faculty",
    scopeNote: "Assigned demo classes shell, plus AI Library & Virtual Lab shells.",
    accentTone: "navy",
    accessibleRoutes: ["/faculty", "/library", "/virtual-lab"],
  },
  {
    id: "demo-admin-01",
    role: "admin",
    email: "admin@demo.edu",
    displayName: "Demo Admin",
    shortLabel: "Admin",
    homeRoute: "/admin",
    scopeNote: "Configurable pilot administration shell, plus AI Library & Virtual Lab shells.",
    accentTone: "navy",
    accessibleRoutes: ["/admin", "/library", "/virtual-lab"],
  },
];

export const ROLE_HOME_ROUTES: Record<DemoRole, DemoAccountRecord["homeRoute"]> = {
  student: "/student",
  parent: "/parent",
  faculty: "/faculty",
  admin: "/admin",
};

export function findDemoAccountByEmail(email: string): DemoAccountRecord | undefined {
  const normalized = email.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((account) => account.email.toLowerCase() === normalized);
}

export function findDemoAccountById(id: string): DemoAccountRecord | undefined {
  return DEMO_ACCOUNTS.find((account) => account.id === id);
}

export function findDemoAccountByRole(role: DemoRole): DemoAccountRecord | undefined {
  return DEMO_ACCOUNTS.find((account) => account.role === role);
}
