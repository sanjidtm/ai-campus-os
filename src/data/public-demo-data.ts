import { INSTITUTION_CONFIG } from "@/config/institution";
import type {
  DemoSemesterOutline,
  FictionalFacultyProfile,
  PublicDepartmentItem,
  PublicEventItem,
  PublicProgrammeItem,
} from "@/types";

/**
 * Shared typed mock data for the Milestone 3 Public Website.
 * STRICT RULE: Zero official institutional rankings, accreditations, real staff
 * names, phone numbers, fees, or unverified regulations. All items are fictional
 * demo placeholders derived cleanly for UI prototyping only.
 */

export const PUBLIC_DEPARTMENTS: readonly PublicDepartmentItem[] = [
  {
    id: "dept-pilot-ee",
    name: INSTITUTION_CONFIG.pilotDepartment.name,
    code: INSTITUTION_CONFIG.pilotDepartment.code,
    status: "pilot",
    summary:
      "Active Phase 1 configurable pilot department demonstrating unified student, parent, faculty, admin, AI Library, and Virtual Lab workflows.",
    focusAreas: [
      "Circuit Theory & Measurements (Sample)",
      "Electrical Machines & Drives (Sample)",
      "Power Systems & Smart Grids (Sample)",
      "Control Systems & Automation (Sample)",
    ],
    isPlaceholder: true,
  },
  {
    id: "dept-planned-ece",
    name: "Electronics & Communication",
    code: "FUTURE-EC",
    status: "planned",
    summary:
      "Configurable expansion template reserved for multi-department rollout after pilot verification.",
    focusAreas: [
      "Analog & Digital Electronics (Planned)",
      "Signal Processing (Planned)",
      "Embedded Systems (Planned)",
    ],
    isPlaceholder: true,
  },
  {
    id: "dept-planned-cs",
    name: "Computer Science & Engineering",
    code: "FUTURE-CS",
    status: "planned",
    summary:
      "Configurable expansion template ready to inherit the same portal architecture and Supabase schema in Phase 2.",
    focusAreas: [
      "Algorithms & Data Structures (Planned)",
      "Database Systems (Planned)",
      "Software Engineering (Planned)",
    ],
    isPlaceholder: true,
  },
  {
    id: "dept-planned-me",
    name: "Mechanical Engineering",
    code: "FUTURE-ME",
    status: "planned",
    summary:
      "Configurable expansion template illustrating how non-pilot departments adopt shared attendance, timetable, and exam tools.",
    focusAreas: [
      "Thermal Engineering (Planned)",
      "Manufacturing Systems (Planned)",
      "Engineering Design (Planned)",
    ],
    isPlaceholder: true,
  },
];

export const PUBLIC_PROGRAMMES: readonly PublicProgrammeItem[] = [
  {
    id: "prog-ee-ug",
    title: "Undergraduate Engineering Programme (Pilot Template)",
    level: "UG Placeholder",
    durationLabel: "8 Semesters (Configurable)",
    departmentCode: INSTITUTION_CONFIG.pilotDepartment.code,
    status: "pilot_placeholder",
    summary:
      "Configurable academic structure modeling semesters, subjects, shared attendance calculation, examinations, and lab modules without asserting official university regulations.",
    highlights: [
      "Core foundational engineering courses (placeholder)",
      "Integrated virtual & physical lab workflow mapping",
      "Shared attendance formula: Present ÷ Conducted × 100",
    ],
  },
  {
    id: "prog-ee-lab",
    title: "Integrated AI Virtual Lab Track (Prototype Direction)",
    level: "Skill Module",
    durationLabel: "Cross-Semester Demo",
    departmentCode: INSTITUTION_CONFIG.pilotDepartment.code,
    status: "pilot_placeholder",
    summary:
      "Preview track designed to connect theory modules with browser-based circuit calculations (beginning with Ohm's Law in Milestone 7).",
    highlights: [
      "Formula-driven simulation workspace preview",
      "Structured observation & report generation flow",
      "Clearly labelled demo AI lab assistant direction",
    ],
  },
  {
    id: "prog-future-pg",
    title: "Postgraduate & Research Expansion",
    level: "PG Placeholder",
    durationLabel: "To Be Configured",
    departmentCode: "PHASE-2",
    status: "future_phase",
    summary:
      "Reserved template for postgraduate schemes, seminar tracking, and faculty-approved research library collections once official data is supplied.",
    highlights: [
      "Awaiting institutional scheme & credit verification",
      "Compatible with Phase 2 PostgreSQL/RLS data model",
    ],
  },
];

export const DEMO_SEMESTER_OUTLINE: readonly DemoSemesterOutline[] = [
  {
    semester: 1,
    label: "S1 · Demo",
    theme: "Foundations",
    sampleTopics: ["Engineering Math (Sample)", "Basic Electrical Concepts"],
  },
  {
    semester: 2,
    label: "S2 · Demo",
    theme: "Core Basics",
    sampleTopics: ["Circuit Elements (Sample)", "Engineering Graphics"],
  },
  {
    semester: 3,
    label: "S3 · Demo",
    theme: "Circuits & Logic",
    sampleTopics: ["Network Analysis (Sample)", "Digital Fundamentals"],
  },
  {
    semester: 4,
    label: "S4 · Demo",
    theme: "Machines I",
    sampleTopics: ["DC Machines (Sample)", "Electrical Measurements"],
  },
  {
    semester: 5,
    label: "S5 · Demo",
    theme: "Power & Control",
    sampleTopics: ["AC Machines (Sample)", "Control Fundamentals"],
  },
  {
    semester: 6,
    label: "S6 · Demo",
    theme: "Systems Design",
    sampleTopics: ["Power Electronics (Sample)", "Transmission Overview"],
  },
  {
    semester: 7,
    label: "S7 · Demo",
    theme: "Electives",
    sampleTopics: ["Smart Grid Intro (Sample)", "Seminar Preview"],
  },
  {
    semester: 8,
    label: "S8 · Demo",
    theme: "Capstone",
    sampleTopics: ["Project Workflow (Sample)", "Industrial Practice"],
  },
];

export const FICTIONAL_FACULTY_PROFILES: readonly FictionalFacultyProfile[] = [
  {
    id: "fac-demo-01",
    displayLabel: "Faculty Persona A (Fictional)",
    roleTitle: "Pilot Coordinator · Placeholder",
    departmentName: INSTITUTION_CONFIG.pilotDepartment.name,
    specialization: "Power Systems",
    availabilityLabel: "Demo Office Hours: Mon & Wed (Sample)",
    demoEmail: "faculty.a@demo.edu",
    avatarInitials: "FA",
    isFictional: true,
  },
  {
    id: "fac-demo-02",
    displayLabel: "Faculty Persona B (Fictional)",
    roleTitle: "Course Mentor · Placeholder",
    departmentName: INSTITUTION_CONFIG.pilotDepartment.name,
    specialization: "Circuit Theory",
    availabilityLabel: "Demo Office Hours: Tue & Thu (Sample)",
    demoEmail: "faculty.b@demo.edu",
    avatarInitials: "FB",
    isFictional: true,
  },
  {
    id: "fac-demo-03",
    displayLabel: "Faculty Persona C (Fictional)",
    roleTitle: "Lab Supervisor · Placeholder",
    departmentName: INSTITUTION_CONFIG.pilotDepartment.name,
    specialization: "Control Systems",
    availabilityLabel: "Demo Office Hours: Wed & Fri (Sample)",
    demoEmail: "faculty.c@demo.edu",
    avatarInitials: "FC",
    isFictional: true,
  },
  {
    id: "fac-demo-04",
    displayLabel: "Faculty Persona D (Fictional)",
    roleTitle: "Academic Advisor · Placeholder",
    departmentName: INSTITUTION_CONFIG.pilotDepartment.name,
    specialization: "Electrical Machines",
    availabilityLabel: "Demo Office Hours: Mon & Thu (Sample)",
    demoEmail: "faculty.d@demo.edu",
    avatarInitials: "FD",
    isFictional: true,
  },
  {
    id: "fac-demo-05",
    displayLabel: "Faculty Persona E (Fictional)",
    roleTitle: "Research Guide · Placeholder",
    departmentName: INSTITUTION_CONFIG.pilotDepartment.name,
    specialization: "Power Electronics",
    availabilityLabel: "Demo Office Hours: Tue & Fri (Sample)",
    demoEmail: "faculty.e@demo.edu",
    avatarInitials: "FE",
    isFictional: true,
  },
  {
    id: "fac-demo-06",
    displayLabel: "Faculty Persona F (Fictional)",
    roleTitle: "Library Liaison · Placeholder",
    departmentName: INSTITUTION_CONFIG.pilotDepartment.name,
    specialization: "Measurements & Instrumentation",
    availabilityLabel: "Demo Office Hours: Mon & Fri (Sample)",
    demoEmail: "faculty.f@demo.edu",
    avatarInitials: "FF",
    isFictional: true,
  },
];

export const DEMO_EVENTS_AND_NOTICES: readonly PublicEventItem[] = [
  {
    id: "evt-demo-01",
    title: "AI Campus OS Pilot Walkthrough (Sample Event)",
    category: "event",
    dateLabel: "Sample Date · Week 2",
    locationLabel: "Main Seminar Hall (Placeholder)",
    departmentLabel: INSTITUTION_CONFIG.pilotDepartment.name,
    summary:
      "Demonstrates how students, parents, faculty, and administrators share one unified platform across configurable campus modules.",
    isDemoContent: true,
  },
  {
    id: "evt-demo-02",
    title: "Circuit Simulation Workshop Preview (Sample)",
    category: "workshop",
    dateLabel: "Sample Date · Week 4",
    locationLabel: "Virtual Lab Workspace (Preview)",
    departmentLabel: INSTITUTION_CONFIG.pilotDepartment.name,
    summary:
      "Hands-on orientation introducing the interactive Ohm's Law simulator inside the AI Virtual Lab workspace.",
    isDemoContent: true,
  },
  {
    id: "evt-demo-03",
    title: "Demo Prototype Notice: Fictional Data Only",
    category: "notice",
    dateLabel: "Active Notice · Phase 1",
    locationLabel: "Platform Wide",
    departmentLabel: "AI Campus OS Prototype",
    summary:
      "All profiles, schedules, notices, and enquiry submissions on this public website are strictly fictional placeholders for prototype review.",
    isDemoContent: true,
  },
  {
    id: "evt-demo-04",
    title: "Digital Library Metadata Review (Sample Announcement)",
    category: "announcement",
    dateLabel: "Sample Date · Week 5",
    locationLabel: "AI Digital Library Workspace",
    departmentLabel: INSTITUTION_CONFIG.pilotDepartment.name,
    summary:
      "Preview notice describing faculty-approved study material tagging prior to any future RAG integration.",
    isDemoContent: true,
  },
  {
    id: "evt-demo-05",
    title: "Smart Grid Fundamentals Talk (Sample Workshop)",
    category: "workshop",
    dateLabel: "Sample Date · Week 7",
    locationLabel: "Electrical Dept. Room (Placeholder)",
    departmentLabel: INSTITUTION_CONFIG.pilotDepartment.name,
    summary:
      "Fictional seminar card illustrating how department events will render with filtering and category tags.",
    isDemoContent: true,
  },
  {
    id: "evt-demo-06",
    title: "Phase 2 Configuration Readiness Checklist (Sample)",
    category: "announcement",
    dateLabel: "Upcoming · Phase 2 Prep",
    locationLabel: "Administration Portal",
    departmentLabel: "Platform Wide",
    summary:
      "Placeholder announcement reminding stakeholders to supply verified codes, calendars, and official policies before deployment.",
    isDemoContent: true,
  },
];

export const DEMO_PLATFORM_STATS = [
  {
    id: "stat-screens",
    label: "Planned Main Screens",
    value: "63",
    caption: "Defined in Phase 1 blueprint",
  },
  {
    id: "stat-roles",
    label: "Demo User Roles",
    value: "4",
    caption: "Student, Parent, Faculty, Admin",
  },
  {
    id: "stat-langs",
    label: "UI Languages",
    value: "EN · ML",
    caption: "English & Malayalam typography",
  },
  {
    id: "stat-pilot",
    label: "Pilot Department",
    value: INSTITUTION_CONFIG.pilotDepartment.code,
    caption: `${INSTITUTION_CONFIG.pilotDepartment.name} (configurable)`,
  },
] as const;
