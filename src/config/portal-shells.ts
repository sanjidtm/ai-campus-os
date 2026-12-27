import type { ProtectedShellConfig } from "@/types";

export const PROTECTED_SHELLS: Record<
  "student" | "parent" | "faculty" | "admin" | "library" | "virtual-lab",
  ProtectedShellConfig
> = {
  student: {
    id: "student",
    title: "Student Portal",
    route: "/student",
    milestone: 4,
    allowedRoles: ["student"],
    plannedScreenCount: 12,
    summary:
      "Protected route shell for the fictional student experience. Portal features are scheduled for Milestone 4.",
    scopeBoundaryNote:
      "Scoped strictly to the signed-in fictional student's own academic records — no access to other students' private data.",
    plannedFeatures: [
      "Student dashboard & attendance summary",
      "Profile & academic overview",
      "Subject-wise attendance calculated from shared conducted classes",
      "Timetable, subjects, assignments & study materials",
      "Examinations, results & leave requests",
      "Notifications & clearly labelled demo AI assistant",
    ],
  },
  parent: {
    id: "parent",
    title: "Parent Portal",
    route: "/parent",
    milestone: 4,
    allowedRoles: ["parent"],
    plannedScreenCount: 6,
    summary:
      "Protected route shell for the fictional parent experience. Portal features are scheduled for Milestone 4.",
    scopeBoundaryNote:
      "Scoped strictly to the single verified linked fictional student only — no access to other students, faculty, admin, library admin, or lab tools.",
    plannedFeatures: [
      "Linked fictional student dashboard",
      "Attendance summary & alerts",
      "Academic performance & result snapshots",
      "Fees status (demo-only, no real payments)",
      "Department notices & announcements",
      "Faculty communication demo log",
    ],
  },
  faculty: {
    id: "faculty",
    title: "Faculty Portal",
    route: "/faculty",
    milestone: 5,
    allowedRoles: ["faculty"],
    plannedScreenCount: 9,
    summary:
      "Protected route shell for assigned faculty workflows. Portal features and demo CRUD are scheduled for Milestone 5.",
    scopeBoundaryNote:
      "Scoped to assigned demo classes in the configurable pilot department only.",
    plannedFeatures: [
      "Faculty dashboard & assigned classes",
      "Attendance marking flow (updates shared Attendance %)",
      "Class timetable & student roster view",
      "Assignments & study material publishing (demo CRUD)",
      "Examinations & marks entry demo",
      "Clearly labelled AI teaching assistant demo",
    ],
  },
  admin: {
    id: "admin",
    title: "Central Admin Portal",
    route: "/admin",
    milestone: 5,
    allowedRoles: ["admin"],
    plannedScreenCount: 12,
    summary:
      "Protected route shell for central pilot administration. Demo CRUD and management screens are scheduled for Milestone 5.",
    scopeBoundaryNote:
      "Manages configurable demo entities for the Electrical Department pilot (no real institutional records).",
    plannedFeatures: [
      "Admin overview & pilot department configuration",
      "Demo users, students & faculty management (CRUD)",
      "Departments, courses, semesters & subjects setup",
      "Attendance, timetable & examination oversight",
      "Library metadata & Virtual Lab catalogue references",
      "Settings, reports & Reset Demo Data controls",
    ],
  },
  library: {
    id: "library",
    title: "AI Digital Library",
    route: "/library",
    milestone: 6,
    allowedRoles: ["student", "faculty", "admin"],
    plannedScreenCount: 6,
    summary:
      "Protected workspace shell for the AI Digital Library. Library browsing, PDF viewing, and sample AI chat are scheduled for Milestone 6.",
    scopeBoundaryNote:
      "Available to Student, Faculty, and Admin demo roles only. Phase 1 will use clearly labelled sample AI chat & citations — no live RAG.",
    plannedFeatures: [
      "Library overview & browse/filter catalogue",
      "Sample document & PDF viewer",
      "Saved resources list (demo persistence)",
      "Clearly labelled sample AI study chat with sample citations",
      "Admin metadata management demo",
      "Direct subject mapping to configurable pilot courses",
    ],
  },
  "virtual-lab": {
    id: "virtual-lab",
    title: "AI Virtual Lab",
    route: "/virtual-lab",
    milestone: 7,
    allowedRoles: ["student", "faculty", "admin"],
    plannedScreenCount: 7,
    summary:
      "Protected workspace shell for the AI Virtual Lab. Experiments and the Ohm's Law simulator are scheduled for Milestone 7.",
    scopeBoundaryNote:
      "Available to Student, Faculty, and Admin demo roles only. Phase 1 will include a genuinely calculated Ohm's Law simulator (I = V / R).",
    plannedFeatures: [
      "Virtual Lab overview & experiment catalogue",
      "Experiment details, theory & safety notes",
      "Calculated Ohm's Law workspace (I = V / R with zero-resistance validation)",
      "Clearly labelled AI lab assistant demo",
      "Experiment report preview & submission demo",
      "Session history view (demo-only local state)",
    ],
  },
};
