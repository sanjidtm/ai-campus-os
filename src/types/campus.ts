import type { DemoRole } from "./common";

/**
 * Typed domain entities for Phase 1 fictional demo data and Phase 2 Supabase migration.
 * Do not populate these interfaces with real student, parent, faculty, or payment data.
 */

export interface Department {
  id: string;
  name: string;
  code: string;
  isPilot: boolean;
  isActive: boolean;
}

export interface CourseProgram {
  id: string;
  departmentId: string;
  name: string;
  shortCode: string;
  totalSemesters: number;
}

export interface Subject {
  id: string;
  departmentId: string;
  courseId: string;
  semester: number;
  code: string;
  title: string;
  credits: number;
  isPlaceholder: boolean;
}

export interface DemoUserProfile {
  id: string;
  role: DemoRole;
  displayName: string;
  email: string;
  departmentId: string;
  isDemoIdentity: true;
}

export interface StudentRecord extends DemoUserProfile {
  role: "student";
  registerCode: string;
  semester: number;
  linkedParentId?: string;
}

export interface ParentLink {
  parentId: string;
  linkedStudentId: string;
  verificationStatus: "demo_verified";
}

export interface FacultyRecord extends DemoUserProfile {
  role: "faculty";
  designation: string;
  assignedSubjectIds: string[];
}

export interface AttendanceSession {
  id: string;
  subjectId: string;
  facultyId: string;
  conductedAt: string;
  topic: string;
  totalPresent: number;
  totalStudents: number;
}

export interface AttendanceSummary {
  subjectId: string;
  presentClasses: number;
  totalConductedClasses: number;
  percentage: number;
}

export interface LibraryResource {
  id: string;
  departmentId: string;
  subjectId?: string;
  title: string;
  authorLabel: string;
  resourceType: "pdf" | "notes" | "reference" | "video_guide";
  publishedYear: number;
  summary: string;
  isSampleResource: true;
}

export interface LabExperiment {
  id: string;
  departmentId: string;
  title: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  hasInteractiveSimulator: boolean;
  formulaLabel?: string;
}
