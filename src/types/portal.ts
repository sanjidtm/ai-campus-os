export type AttendanceStatus = "present" | "absent";

export type AssignmentStatus = "pending" | "submitted" | "graded";

export type MaterialType = "notes" | "pdf" | "slides" | "lab_guide";

export type ExamType = "internal" | "lab" | "end_sem";

export type LeaveStatus = "pending_demo" | "sample_approved";

export type FeeStatus = "paid_demo" | "due_demo" | "upcoming_demo";

export interface PortalStudentProfile {
  studentId: string;
  displayName: string;
  email: string;
  registerCode: string;
  departmentName: string;
  departmentCode: string;
  semesterLabel: string;
  sectionLabel: string;
  advisorLabel: string;
  linkedParentId: string;
  /** Editable non-sensitive demo preferences */
  studyGoalNote: string;
  preferredStudySlot: "morning" | "afternoon" | "evening";
  reminderEnabled: boolean;
  isFictional: true;
}

export interface PortalParentProfile {
  parentId: string;
  displayName: string;
  email: string;
  linkedStudentId: string;
  relationshipLabel: string;
  verificationLabel: "demo_verified";
  isFictional: true;
}

export interface PortalSubject {
  id: string;
  code: string;
  title: string;
  category: "core" | "lab" | "elective";
  placeholderCredits: number;
  facultyLabel: string;
  facultyEmail: string;
  summary: string;
  isPlaceholder: true;
}

export interface PortalAttendanceRecord {
  id: string;
  studentId: string;
  subjectId: string;
  dateLabel: string;
  sessionLabel: string;
  topic: string;
  status: AttendanceStatus;
}

export interface SubjectAttendanceStat {
  subjectId: string;
  subjectCode: string;
  subjectTitle: string;
  presentClasses: number;
  totalConductedClasses: number;
  percentage: number;
}

export interface TimetableSlot {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  timeLabel: string;
  roomLabel: string;
  subjectId: string;
  sessionType: "Lecture" | "Lab" | "Tutorial";
}

export interface PortalAssignment {
  id: string;
  studentId: string;
  subjectId: string;
  title: string;
  dueLabel: string;
  status: AssignmentStatus;
  maxPoints: number;
  awardedPoints?: number;
  submissionNote?: string;
  description: string;
}

export interface StudyMaterialItem {
  id: string;
  subjectId: string;
  title: string;
  type: MaterialType;
  moduleLabel: string;
  updatedLabel: string;
  summary: string;
  previewContent: string;
}

export interface ExaminationItem {
  id: string;
  subjectId: string;
  title: string;
  type: ExamType;
  dateLabel: string;
  timeLabel: string;
  venueLabel: string;
  status: "upcoming_demo" | "completed_demo";
}

export interface ResultItem {
  id: string;
  studentId: string;
  subjectId: string;
  examTitle: string;
  score: number;
  maxScore: number;
  demoBand: string;
  publishedLabel: string;
}

export interface LeaveRequestItem {
  id: string;
  studentId: string;
  startDate: string;
  endDate: string;
  leaveType: "medical_demo" | "academic_demo" | "personal_demo";
  reason: string;
  status: LeaveStatus;
  submittedAt: string;
}

export interface PortalNotificationItem {
  id: string;
  audience: "student" | "parent" | "both";
  category: "attendance" | "assignment" | "exam" | "notice" | "fees";
  title: string;
  body: string;
  dateLabel: string;
  isRead: boolean;
}

export interface FeeLineItem {
  id: string;
  studentId: string;
  title: string;
  termLabel: string;
  amountLabel: string;
  dueLabel: string;
  status: FeeStatus;
  note: string;
  isDemoOnly: true;
}

export interface ParentMessageItem {
  id: string;
  parentId: string;
  linkedStudentId: string;
  recipientLabel: string;
  subject: string;
  body: string;
  sentAt: string;
  status: "demo_logged";
}

export interface AssistantDemoMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface AdminUserRecord {
  id: string;
  displayName: string;
  email: string;
  role: "student" | "parent" | "faculty" | "admin";
  departmentCode: string;
  status: "active_demo" | "inactive_demo";
  isFictional: true;
}

export interface StudentRosterRecord {
  id: string;
  displayName: string;
  registerCode: string;
  email: string;
  semesterLabel: string;
  departmentCode: string;
  status: "active_demo" | "inactive_demo";
  isPrimaryDemoStudent: boolean;
}

export interface FacultyRosterRecord {
  id: string;
  displayName: string;
  designation: string;
  email: string;
  departmentCode: string;
  specialization: string;
  isFictional: true;
}

export interface AdminDepartmentRecord {
  id: string;
  name: string;
  code: string;
  status: "pilot" | "planned";
  description: string;
}

export interface LibraryMetadataRecord {
  id: string;
  title: string;
  subjectCode: string;
  resourceType: "pdf" | "notes" | "reference";
  authorLabel: string;
  status: "catalogued_demo" | "draft_demo";
}

export interface VirtualLabMetadataRecord {
  id: string;
  title: string;
  subjectCode: string;
  category: string;
  formulaLabel: string;
  status: "planned_m7" | "draft_demo";
}

export interface PortalDemoState {
  studentProfile: PortalStudentProfile;
  parentProfile: PortalParentProfile;
  assignedFacultySubjectIds: string[];
  subjects: PortalSubject[];
  attendanceRecords: PortalAttendanceRecord[];
  timetable: TimetableSlot[];
  assignments: PortalAssignment[];
  materials: StudyMaterialItem[];
  examinations: ExaminationItem[];
  results: ResultItem[];
  leaveRequests: LeaveRequestItem[];
  notifications: PortalNotificationItem[];
  fees: FeeLineItem[];
  parentMessages: ParentMessageItem[];
  assistantMessages: AssistantDemoMessage[];
  facultyAssistantMessages: AssistantDemoMessage[];
  adminUsers: AdminUserRecord[];
  studentRoster: StudentRosterRecord[];
  facultyRoster: FacultyRosterRecord[];
  departments: AdminDepartmentRecord[];
  libraryMetadata: LibraryMetadataRecord[];
  virtualLabMetadata: VirtualLabMetadataRecord[];
}

/**
 * Only non-sensitive fictional demo mutations are persisted in localStorage.
 */
export interface PersistedPortalMutations {
  profileOverrides: {
    studyGoalNote: string;
    preferredStudySlot: "morning" | "afternoon" | "evening";
    reminderEnabled: boolean;
  };
  assignmentUpdates: Record<
    string,
    { status: AssignmentStatus; submissionNote?: string }
  >;
  addedLeaveRequests: LeaveRequestItem[];
  readNotificationIds: string[];
  addedParentMessages: ParentMessageItem[];
  assistantMessages: AssistantDemoMessage[];
  facultyAssistantMessages: AssistantDemoMessage[];
  /** Full CRUD overrides (null means keep seed data) */
  subjectsOverride: PortalSubject[] | null;
  attendanceOverride: PortalAttendanceRecord[] | null;
  timetableOverride: TimetableSlot[] | null;
  assignmentsOverride: PortalAssignment[] | null;
  materialsOverride: StudyMaterialItem[] | null;
  examinationsOverride: ExaminationItem[] | null;
  resultsOverride: ResultItem[] | null;
  adminUsersOverride: AdminUserRecord[] | null;
  studentRosterOverride: StudentRosterRecord[] | null;
  facultyRosterOverride: FacultyRosterRecord[] | null;
  departmentsOverride: AdminDepartmentRecord[] | null;
  libraryMetadataOverride: LibraryMetadataRecord[] | null;
  virtualLabMetadataOverride: VirtualLabMetadataRecord[] | null;
}
