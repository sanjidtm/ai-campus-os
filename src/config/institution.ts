import type { InstitutionConfig } from "@/types";

/**
 * Configurable institution and pilot department settings.
 * All codes, names, and assignments remain replaceable without touching UI components.
 * Do not add unverified official facts, real staff names, logos, or credentials.
 */
export const INSTITUTION_CONFIG: InstitutionConfig = {
  name: "Institute of Engineering and Technology",
  shortName: "IET",
  university: "University of Calicut",
  tagline: "One Campus. One Platform. Complete Automation.",
  pilotDepartment: {
    name: "Electrical Department",
    code: "PILOT-EE",
    isConfiguredPlaceholder: true,
    pilotCohortNote: "Configurable single-department pilot context (demo placeholder code)",
    sampleSemestersCount: 8,
  },
  supportedLocales: ["en", "ml"] as const,
  demoAccounts: [
    {
      role: "student",
      email: "student@demo.edu",
      scopeNote: "Personal demo student records only",
    },
    {
      role: "parent",
      email: "parent@demo.edu",
      scopeNote: "Linked fictional student only",
    },
    {
      role: "faculty",
      email: "faculty@demo.edu",
      scopeNote: "Assigned demo classes only",
    },
    {
      role: "admin",
      email: "admin@demo.edu",
      scopeNote: "Configurable pilot administration demo",
    },
  ],
};
