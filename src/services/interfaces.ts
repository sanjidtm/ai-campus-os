import type {
  AttendanceSummary,
  Department,
  InstitutionConfig,
  LabExperiment,
  LibraryResource,
  Subject,
} from "@/types";

/**
 * Data-access contracts isolating UI from the underlying store.
 * Phase 1 (Milestones 2–7) will implement typed mock services against these interfaces.
 * Phase 2 can swap implementations to Supabase + PostgreSQL + RLS without rewriting UI.
 */

export interface IInstitutionConfigService {
  getConfig(): Promise<InstitutionConfig>;
  getPilotDepartment(): Promise<Department>;
  listSubjects(departmentId: string): Promise<Subject[]>;
}

export interface IAttendanceService {
  getStudentSummary(studentId: string): Promise<AttendanceSummary[]>;
}

export interface ILibraryService {
  listResources(query?: string): Promise<LibraryResource[]>;
  getResourceById(id: string): Promise<LibraryResource | null>;
}

export interface IVirtualLabService {
  listExperiments(): Promise<LabExperiment[]>;
  getExperimentById(id: string): Promise<LabExperiment | null>;
}
