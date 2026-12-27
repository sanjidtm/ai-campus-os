"use client";

import * as React from "react";
import { INITIAL_PORTAL_DEMO_STATE } from "@/data/portal-demo-data";
import {
  computeAverageResultPercentage,
  computeOverallAttendance,
  computeSubjectWiseAttendance,
} from "@/lib/portal-calculations";
import {
  clearPortalMutations,
  readPortalMutations,
  writePortalMutations,
} from "@/services/demo-storage";
import type {
  AdminDepartmentRecord,
  AdminUserRecord,
  AssistantDemoMessage,
  AttendanceStatus,
  ExaminationItem,
  FacultyRosterRecord,
  LeaveRequestItem,
  LibraryMetadataRecord,
  ParentMessageItem,
  PersistedPortalMutations,
  PortalAssignment,
  PortalAttendanceRecord,
  PortalDemoState,
  PortalSubject,
  ResultItem,
  StudentRosterRecord,
  StudyMaterialItem,
  SubjectAttendanceStat,
  TimetableSlot,
  VirtualLabMetadataRecord,
} from "@/types";

const DEFAULT_MUTATIONS: PersistedPortalMutations = {
  profileOverrides: {
    studyGoalNote: INITIAL_PORTAL_DEMO_STATE.studentProfile.studyGoalNote,
    preferredStudySlot: INITIAL_PORTAL_DEMO_STATE.studentProfile.preferredStudySlot,
    reminderEnabled: INITIAL_PORTAL_DEMO_STATE.studentProfile.reminderEnabled,
  },
  assignmentUpdates: {},
  addedLeaveRequests: [],
  readNotificationIds: [],
  addedParentMessages: [],
  assistantMessages: INITIAL_PORTAL_DEMO_STATE.assistantMessages,
  facultyAssistantMessages: INITIAL_PORTAL_DEMO_STATE.facultyAssistantMessages,
  subjectsOverride: null,
  attendanceOverride: null,
  timetableOverride: null,
  assignmentsOverride: null,
  materialsOverride: null,
  examinationsOverride: null,
  resultsOverride: null,
  adminUsersOverride: null,
  studentRosterOverride: null,
  facultyRosterOverride: null,
  departmentsOverride: null,
  libraryMetadataOverride: null,
  virtualLabMetadataOverride: null,
};

function mergeState(mutations: PersistedPortalMutations): PortalDemoState {
  const baseAssignments =
    mutations.assignmentsOverride ?? INITIAL_PORTAL_DEMO_STATE.assignments;

  return {
    ...INITIAL_PORTAL_DEMO_STATE,
    studentProfile: {
      ...INITIAL_PORTAL_DEMO_STATE.studentProfile,
      studyGoalNote:
        mutations.profileOverrides?.studyGoalNote ??
        INITIAL_PORTAL_DEMO_STATE.studentProfile.studyGoalNote,
      preferredStudySlot:
        mutations.profileOverrides?.preferredStudySlot ??
        INITIAL_PORTAL_DEMO_STATE.studentProfile.preferredStudySlot,
      reminderEnabled:
        mutations.profileOverrides?.reminderEnabled ??
        INITIAL_PORTAL_DEMO_STATE.studentProfile.reminderEnabled,
    },
    subjects: mutations.subjectsOverride ?? INITIAL_PORTAL_DEMO_STATE.subjects,
    attendanceRecords:
      mutations.attendanceOverride ?? INITIAL_PORTAL_DEMO_STATE.attendanceRecords,
    timetable: mutations.timetableOverride ?? INITIAL_PORTAL_DEMO_STATE.timetable,
    assignments: baseAssignments.map((item) => {
      const update = mutations.assignmentUpdates?.[item.id];
      return update
        ? {
            ...item,
            status: update.status,
            submissionNote: update.submissionNote ?? item.submissionNote,
          }
        : item;
    }),
    materials: mutations.materialsOverride ?? INITIAL_PORTAL_DEMO_STATE.materials,
    examinations:
      mutations.examinationsOverride ?? INITIAL_PORTAL_DEMO_STATE.examinations,
    results: mutations.resultsOverride ?? INITIAL_PORTAL_DEMO_STATE.results,
    leaveRequests: [
      ...(mutations.addedLeaveRequests ?? []),
      ...INITIAL_PORTAL_DEMO_STATE.leaveRequests,
    ],
    notifications: INITIAL_PORTAL_DEMO_STATE.notifications.map((item) => ({
      ...item,
      isRead:
        item.isRead || (mutations.readNotificationIds ?? []).includes(item.id),
    })),
    parentMessages: [
      ...(mutations.addedParentMessages ?? []),
      ...INITIAL_PORTAL_DEMO_STATE.parentMessages,
    ],
    assistantMessages:
      mutations.assistantMessages && mutations.assistantMessages.length > 0
        ? mutations.assistantMessages
        : INITIAL_PORTAL_DEMO_STATE.assistantMessages,
    facultyAssistantMessages:
      mutations.facultyAssistantMessages &&
      mutations.facultyAssistantMessages.length > 0
        ? mutations.facultyAssistantMessages
        : INITIAL_PORTAL_DEMO_STATE.facultyAssistantMessages,
    adminUsers: mutations.adminUsersOverride ?? INITIAL_PORTAL_DEMO_STATE.adminUsers,
    studentRoster:
      mutations.studentRosterOverride ?? INITIAL_PORTAL_DEMO_STATE.studentRoster,
    facultyRoster:
      mutations.facultyRosterOverride ?? INITIAL_PORTAL_DEMO_STATE.facultyRoster,
    departments:
      mutations.departmentsOverride ?? INITIAL_PORTAL_DEMO_STATE.departments,
    libraryMetadata:
      mutations.libraryMetadataOverride ?? INITIAL_PORTAL_DEMO_STATE.libraryMetadata,
    virtualLabMetadata:
      mutations.virtualLabMetadataOverride ??
      INITIAL_PORTAL_DEMO_STATE.virtualLabMetadata,
  };
}

interface PortalDataContextValue {
  data: PortalDemoState;
  overallAttendance: {
    presentClasses: number;
    totalConductedClasses: number;
    percentage: number;
  };
  subjectAttendance: SubjectAttendanceStat[];
  facultySubjects: PortalSubject[];
  averageResultPercentage: number;
  getSubjectLabel: (subjectId: string) => string;
  // Student & Parent actions
  updateProfilePreferences: (next: PersistedPortalMutations["profileOverrides"]) => void;
  submitDemoAssignment: (assignmentId: string, submissionNote: string) => void;
  submitLeaveRequest: (payload: {
    startDate: string;
    endDate: string;
    leaveType: LeaveRequestItem["leaveType"];
    reason: string;
  }) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: (audience: "student" | "parent") => void;
  sendParentMessage: (payload: {
    recipientLabel: string;
    subject: string;
    body: string;
  }) => void;
  sendAssistantPrompt: (prompt: string) => void;
  sendFacultyAssistantPrompt: (prompt: string) => void;
  // Attendance marking (updates Student/Parent/Faculty/Admin consistently)
  recordAttendanceSession: (payload: {
    subjectId: string;
    dateLabel: string;
    sessionLabel: string;
    topic: string;
    status: AttendanceStatus;
  }) => void;
  // Faculty & Admin CRUD
  saveAssignment: (item: PortalAssignment) => void;
  deleteAssignment: (id: string) => void;
  saveMaterial: (item: StudyMaterialItem) => void;
  deleteMaterial: (id: string) => void;
  saveResult: (item: ResultItem) => void;
  deleteResult: (id: string) => void;
  saveExamination: (item: ExaminationItem) => void;
  deleteExamination: (id: string) => void;
  saveTimetableSlot: (item: TimetableSlot) => void;
  deleteTimetableSlot: (id: string) => void;
  saveSubject: (item: PortalSubject) => void;
  deleteSubject: (id: string) => void;
  saveDepartment: (item: AdminDepartmentRecord) => void;
  deleteDepartment: (id: string) => void;
  saveAdminUser: (item: AdminUserRecord) => void;
  deleteAdminUser: (id: string) => void;
  saveStudentRoster: (item: StudentRosterRecord) => void;
  deleteStudentRoster: (id: string) => void;
  saveFacultyRoster: (item: FacultyRosterRecord) => void;
  deleteFacultyRoster: (id: string) => void;
  saveLibraryMeta: (item: LibraryMetadataRecord) => void;
  deleteLibraryMeta: (id: string) => void;
  saveLabMeta: (item: VirtualLabMetadataRecord) => void;
  deleteLabMeta: (id: string) => void;
  resetPortalData: () => void;
}

const PortalDataContext = React.createContext<PortalDataContextValue | null>(null);

function upsertById<T extends { id: string }>(list: readonly T[], item: T): T[] {
  const exists = list.some((entry) => entry.id === item.id);
  return exists
    ? list.map((entry) => (entry.id === item.id ? item : entry))
    : [item, ...list];
}

export function PortalDataProvider({ children }: { children: React.ReactNode }) {
  const [mutations, setMutations] = React.useState<PersistedPortalMutations>(
    DEFAULT_MUTATIONS
  );

  React.useEffect(() => {
    const stored = readPortalMutations();
    if (stored) {
      setMutations({
        ...DEFAULT_MUTATIONS,
        ...stored,
        profileOverrides: stored.profileOverrides ?? DEFAULT_MUTATIONS.profileOverrides,
        assignmentUpdates: stored.assignmentUpdates ?? {},
        addedLeaveRequests: stored.addedLeaveRequests ?? [],
        readNotificationIds: stored.readNotificationIds ?? [],
        addedParentMessages: stored.addedParentMessages ?? [],
        assistantMessages:
          stored.assistantMessages && stored.assistantMessages.length > 0
            ? stored.assistantMessages
            : INITIAL_PORTAL_DEMO_STATE.assistantMessages,
        facultyAssistantMessages:
          stored.facultyAssistantMessages &&
          stored.facultyAssistantMessages.length > 0
            ? stored.facultyAssistantMessages
            : INITIAL_PORTAL_DEMO_STATE.facultyAssistantMessages,
      });
    }
  }, []);

  const persist = React.useCallback(
    (updater: (prev: PersistedPortalMutations) => PersistedPortalMutations) => {
      setMutations((prev) => {
        const next = updater(prev);
        writePortalMutations(next);
        return next;
      });
    },
    []
  );

  const data = React.useMemo(() => mergeState(mutations), [mutations]);

  const overallAttendance = React.useMemo(
    () => computeOverallAttendance(data.attendanceRecords),
    [data.attendanceRecords]
  );

  const subjectAttendance = React.useMemo(
    () => computeSubjectWiseAttendance(data.subjects, data.attendanceRecords),
    [data.subjects, data.attendanceRecords]
  );

  const facultySubjects = React.useMemo(
    () =>
      data.subjects.filter((subject) =>
        data.assignedFacultySubjectIds.includes(subject.id)
      ),
    [data.assignedFacultySubjectIds, data.subjects]
  );

  const averageResultPercentage = React.useMemo(
    () => computeAverageResultPercentage(data.results),
    [data.results]
  );

  const getSubjectLabel = React.useCallback(
    (subjectId: string) => {
      const match = data.subjects.find((item) => item.id === subjectId);
      return match ? `${match.code} · ${match.title}` : subjectId;
    },
    [data.subjects]
  );

  const updateProfilePreferences = React.useCallback(
    (next: PersistedPortalMutations["profileOverrides"]) => {
      persist((prev) => ({ ...prev, profileOverrides: next }));
    },
    [persist]
  );

  const submitDemoAssignment = React.useCallback(
    (assignmentId: string, submissionNote: string) => {
      persist((prev) => ({
        ...prev,
        assignmentUpdates: {
          ...prev.assignmentUpdates,
          [assignmentId]: {
            status: "submitted",
            submissionNote:
              submissionNote.trim() || "Demo submission recorded locally.",
          },
        },
      }));
    },
    [persist]
  );

  const submitLeaveRequest = React.useCallback(
    (payload: {
      startDate: string;
      endDate: string;
      leaveType: LeaveRequestItem["leaveType"];
      reason: string;
    }) => {
      const item: LeaveRequestItem = {
        id: `lv-demo-${Date.now()}`,
        studentId: data.studentProfile.studentId,
        startDate: payload.startDate,
        endDate: payload.endDate,
        leaveType: payload.leaveType,
        reason: payload.reason.trim(),
        status: "pending_demo",
        submittedAt: "Just now (Demo)",
      };
      persist((prev) => ({
        ...prev,
        addedLeaveRequests: [item, ...prev.addedLeaveRequests],
      }));
    },
    [data.studentProfile.studentId, persist]
  );

  const markNotificationRead = React.useCallback(
    (notificationId: string) => {
      persist((prev) => ({
        ...prev,
        readNotificationIds: prev.readNotificationIds.includes(notificationId)
          ? prev.readNotificationIds
          : [...prev.readNotificationIds, notificationId],
      }));
    },
    [persist]
  );

  const markAllNotificationsRead = React.useCallback(
    (audience: "student" | "parent") => {
      const ids = data.notifications
        .filter((item) => item.audience === audience || item.audience === "both")
        .map((item) => item.id);
      persist((prev) => ({
        ...prev,
        readNotificationIds: Array.from(
          new Set([...prev.readNotificationIds, ...ids])
        ),
      }));
    },
    [data.notifications, persist]
  );

  const sendParentMessage = React.useCallback(
    (payload: { recipientLabel: string; subject: string; body: string }) => {
      const item: ParentMessageItem = {
        id: `msg-demo-${Date.now()}`,
        parentId: data.parentProfile.parentId,
        linkedStudentId: data.parentProfile.linkedStudentId,
        recipientLabel: payload.recipientLabel,
        subject: payload.subject.trim(),
        body: payload.body.trim(),
        sentAt: "Just now (Demo)",
        status: "demo_logged",
      };
      persist((prev) => ({
        ...prev,
        addedParentMessages: [item, ...prev.addedParentMessages],
      }));
    },
    [data.parentProfile.linkedStudentId, data.parentProfile.parentId, persist]
  );

  const sendAssistantPrompt = React.useCallback(
    (prompt: string) => {
      const clean = prompt.trim();
      if (!clean) return;
      const lower = clean.toLowerCase();
      let reply: string;

      if (lower.includes("attendance")) {
        reply = `[DEMO REPLY — No Live AI] Based on the shared fictional attendance log, your overall attendance is ${overallAttendance.percentage}% (${overallAttendance.presentClasses} present out of ${overallAttendance.totalConductedClasses} conducted classes). Formula: Present ÷ Conducted × 100.`;
      } else if (lower.includes("assignment") || lower.includes("due")) {
        const pendingCount = data.assignments.filter(
          (item) => item.status === "pending"
        ).length;
        reply = `[DEMO REPLY — No Live AI] You currently have ${pendingCount} pending fictional assignment(s). Visit /student/assignments to test submitting a demo note.`;
      } else if (lower.includes("exam") || lower.includes("result")) {
        const upcoming = data.examinations.filter(
          (item) => item.status === "upcoming_demo"
        ).length;
        reply = `[DEMO REPLY — No Live AI] There are ${upcoming} upcoming placeholder examination(s) on your schedule, and your current average sample result is ${averageResultPercentage}%.`;
      } else {
        reply = `[DEMO REPLY — No Live AI] Thanks for testing the sample assistant! I only return canned prototype summaries (no live LLM, PDF retrieval, or RAG). Try asking about "attendance", "assignments", or "exams".`;
      }

      const userMessage: AssistantDemoMessage = {
        id: `usr-${Date.now()}`,
        sender: "user",
        text: clean,
        timestamp: "Just now",
      };
      const botMessage: AssistantDemoMessage = {
        id: `bot-${Date.now() + 1}`,
        sender: "assistant",
        text: reply,
        timestamp: "Demo Reply",
      };

      persist((prev) => ({
        ...prev,
        assistantMessages: [...prev.assistantMessages, userMessage, botMessage],
      }));
    },
    [averageResultPercentage, data.assignments, data.examinations, overallAttendance, persist]
  );

  const sendFacultyAssistantPrompt = React.useCallback(
    (prompt: string) => {
      const clean = prompt.trim();
      if (!clean) return;
      const lower = clean.toLowerCase();
      let reply: string;

      if (lower.includes("class") || lower.includes("subject")) {
        reply = `[DEMO REPLY — No Live AI] You are currently assigned to ${facultySubjects.length} fictional pilot class(es): ${facultySubjects.map((s) => s.code).join(", ")}.`;
      } else if (lower.includes("attendance")) {
        reply = `[DEMO REPLY — No Live AI] The shared fictional student attendance across all pilot classes is ${overallAttendance.percentage}% (${overallAttendance.presentClasses}/${overallAttendance.totalConductedClasses}). Marking attendance updates Student and Parent views immediately.`;
      } else if (lower.includes("assignment") || lower.includes("grad")) {
        const assignedAssignments = data.assignments.filter((a) =>
          data.assignedFacultySubjectIds.includes(a.subjectId)
        );
        const submittedCount = assignedAssignments.filter(
          (a) => a.status === "submitted"
        ).length;
        reply = `[DEMO REPLY — No Live AI] Your assigned classes have ${assignedAssignments.length} fictional assignment(s), including ${submittedCount} awaiting grading review.`;
      } else {
        reply = `[DEMO REPLY — No Live AI] Sample Faculty Teaching Assistant response only — no live AI model or RAG connected. Ask about "classes", "attendance", or "assignments".`;
      }

      const userMessage: AssistantDemoMessage = {
        id: `fusr-${Date.now()}`,
        sender: "user",
        text: clean,
        timestamp: "Just now",
      };
      const botMessage: AssistantDemoMessage = {
        id: `fbot-${Date.now() + 1}`,
        sender: "assistant",
        text: reply,
        timestamp: "Demo Reply",
      };

      persist((prev) => ({
        ...prev,
        facultyAssistantMessages: [
          ...prev.facultyAssistantMessages,
          userMessage,
          botMessage,
        ],
      }));
    },
    [data.assignedFacultySubjectIds, data.assignments, facultySubjects, overallAttendance, persist]
  );

  const recordAttendanceSession = React.useCallback(
    (payload: {
      subjectId: string;
      dateLabel: string;
      sessionLabel: string;
      topic: string;
      status: AttendanceStatus;
    }) => {
      const record: PortalAttendanceRecord = {
        id: `att-fac-${Date.now()}`,
        studentId: data.studentProfile.studentId,
        subjectId: payload.subjectId,
        dateLabel: payload.dateLabel.trim(),
        sessionLabel: payload.sessionLabel.trim() || "Session",
        topic: payload.topic.trim(),
        status: payload.status,
      };
      persist((prev) => ({
        ...prev,
        attendanceOverride: [
          record,
          ...(prev.attendanceOverride ?? INITIAL_PORTAL_DEMO_STATE.attendanceRecords),
        ],
      }));
    },
    [data.studentProfile.studentId, persist]
  );

  // Generic CRUD helpers keeping updates terse and strictly typed
  const saveAssignment = React.useCallback(
    (item: PortalAssignment) =>
      persist((prev) => {
        const nextUpdates = { ...prev.assignmentUpdates };
        delete nextUpdates[item.id];
        return {
          ...prev,
          assignmentUpdates: nextUpdates,
          assignmentsOverride: upsertById(
            prev.assignmentsOverride ?? INITIAL_PORTAL_DEMO_STATE.assignments,
            item
          ),
        };
      }),
    [persist]
  );
  const deleteAssignment = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        assignmentsOverride: (
          prev.assignmentsOverride ?? INITIAL_PORTAL_DEMO_STATE.assignments
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveMaterial = React.useCallback(
    (item: StudyMaterialItem) =>
      persist((prev) => ({
        ...prev,
        materialsOverride: upsertById(
          prev.materialsOverride ?? INITIAL_PORTAL_DEMO_STATE.materials,
          item
        ),
      })),
    [persist]
  );
  const deleteMaterial = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        materialsOverride: (
          prev.materialsOverride ?? INITIAL_PORTAL_DEMO_STATE.materials
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveResult = React.useCallback(
    (item: ResultItem) =>
      persist((prev) => ({
        ...prev,
        resultsOverride: upsertById(
          prev.resultsOverride ?? INITIAL_PORTAL_DEMO_STATE.results,
          item
        ),
      })),
    [persist]
  );
  const deleteResult = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        resultsOverride: (
          prev.resultsOverride ?? INITIAL_PORTAL_DEMO_STATE.results
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveExamination = React.useCallback(
    (item: ExaminationItem) =>
      persist((prev) => ({
        ...prev,
        examinationsOverride: upsertById(
          prev.examinationsOverride ?? INITIAL_PORTAL_DEMO_STATE.examinations,
          item
        ),
      })),
    [persist]
  );
  const deleteExamination = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        examinationsOverride: (
          prev.examinationsOverride ?? INITIAL_PORTAL_DEMO_STATE.examinations
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveTimetableSlot = React.useCallback(
    (item: TimetableSlot) =>
      persist((prev) => ({
        ...prev,
        timetableOverride: upsertById(
          prev.timetableOverride ?? INITIAL_PORTAL_DEMO_STATE.timetable,
          item
        ),
      })),
    [persist]
  );
  const deleteTimetableSlot = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        timetableOverride: (
          prev.timetableOverride ?? INITIAL_PORTAL_DEMO_STATE.timetable
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveSubject = React.useCallback(
    (item: PortalSubject) =>
      persist((prev) => ({
        ...prev,
        subjectsOverride: upsertById(
          prev.subjectsOverride ?? INITIAL_PORTAL_DEMO_STATE.subjects,
          item
        ),
      })),
    [persist]
  );
  const deleteSubject = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        subjectsOverride: (
          prev.subjectsOverride ?? INITIAL_PORTAL_DEMO_STATE.subjects
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveDepartment = React.useCallback(
    (item: AdminDepartmentRecord) =>
      persist((prev) => ({
        ...prev,
        departmentsOverride: upsertById(
          prev.departmentsOverride ?? INITIAL_PORTAL_DEMO_STATE.departments,
          item
        ),
      })),
    [persist]
  );
  const deleteDepartment = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        departmentsOverride: (
          prev.departmentsOverride ?? INITIAL_PORTAL_DEMO_STATE.departments
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveAdminUser = React.useCallback(
    (item: AdminUserRecord) =>
      persist((prev) => ({
        ...prev,
        adminUsersOverride: upsertById(
          prev.adminUsersOverride ?? INITIAL_PORTAL_DEMO_STATE.adminUsers,
          item
        ),
      })),
    [persist]
  );
  const deleteAdminUser = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        adminUsersOverride: (
          prev.adminUsersOverride ?? INITIAL_PORTAL_DEMO_STATE.adminUsers
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveStudentRoster = React.useCallback(
    (item: StudentRosterRecord) =>
      persist((prev) => ({
        ...prev,
        studentRosterOverride: upsertById(
          prev.studentRosterOverride ?? INITIAL_PORTAL_DEMO_STATE.studentRoster,
          item
        ),
      })),
    [persist]
  );
  const deleteStudentRoster = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        studentRosterOverride: (
          prev.studentRosterOverride ?? INITIAL_PORTAL_DEMO_STATE.studentRoster
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveFacultyRoster = React.useCallback(
    (item: FacultyRosterRecord) =>
      persist((prev) => ({
        ...prev,
        facultyRosterOverride: upsertById(
          prev.facultyRosterOverride ?? INITIAL_PORTAL_DEMO_STATE.facultyRoster,
          item
        ),
      })),
    [persist]
  );
  const deleteFacultyRoster = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        facultyRosterOverride: (
          prev.facultyRosterOverride ?? INITIAL_PORTAL_DEMO_STATE.facultyRoster
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveLibraryMeta = React.useCallback(
    (item: LibraryMetadataRecord) =>
      persist((prev) => ({
        ...prev,
        libraryMetadataOverride: upsertById(
          prev.libraryMetadataOverride ?? INITIAL_PORTAL_DEMO_STATE.libraryMetadata,
          item
        ),
      })),
    [persist]
  );
  const deleteLibraryMeta = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        libraryMetadataOverride: (
          prev.libraryMetadataOverride ?? INITIAL_PORTAL_DEMO_STATE.libraryMetadata
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const saveLabMeta = React.useCallback(
    (item: VirtualLabMetadataRecord) =>
      persist((prev) => ({
        ...prev,
        virtualLabMetadataOverride: upsertById(
          prev.virtualLabMetadataOverride ??
            INITIAL_PORTAL_DEMO_STATE.virtualLabMetadata,
          item
        ),
      })),
    [persist]
  );
  const deleteLabMeta = React.useCallback(
    (id: string) =>
      persist((prev) => ({
        ...prev,
        virtualLabMetadataOverride: (
          prev.virtualLabMetadataOverride ??
          INITIAL_PORTAL_DEMO_STATE.virtualLabMetadata
        ).filter((item) => item.id !== id),
      })),
    [persist]
  );

  const resetPortalData = React.useCallback(() => {
    clearPortalMutations();
    setMutations(DEFAULT_MUTATIONS);
  }, []);

  const value = React.useMemo<PortalDataContextValue>(
    () => ({
      data,
      overallAttendance,
      subjectAttendance,
      facultySubjects,
      averageResultPercentage,
      getSubjectLabel,
      updateProfilePreferences,
      submitDemoAssignment,
      submitLeaveRequest,
      markNotificationRead,
      markAllNotificationsRead,
      sendParentMessage,
      sendAssistantPrompt,
      sendFacultyAssistantPrompt,
      recordAttendanceSession,
      saveAssignment,
      deleteAssignment,
      saveMaterial,
      deleteMaterial,
      saveResult,
      deleteResult,
      saveExamination,
      deleteExamination,
      saveTimetableSlot,
      deleteTimetableSlot,
      saveSubject,
      deleteSubject,
      saveDepartment,
      deleteDepartment,
      saveAdminUser,
      deleteAdminUser,
      saveStudentRoster,
      deleteStudentRoster,
      saveFacultyRoster,
      deleteFacultyRoster,
      saveLibraryMeta,
      deleteLibraryMeta,
      saveLabMeta,
      deleteLabMeta,
      resetPortalData,
    }),
    [
      data,
      overallAttendance,
      subjectAttendance,
      facultySubjects,
      averageResultPercentage,
      getSubjectLabel,
      updateProfilePreferences,
      submitDemoAssignment,
      submitLeaveRequest,
      markNotificationRead,
      markAllNotificationsRead,
      sendParentMessage,
      sendAssistantPrompt,
      sendFacultyAssistantPrompt,
      recordAttendanceSession,
      saveAssignment,
      deleteAssignment,
      saveMaterial,
      deleteMaterial,
      saveResult,
      deleteResult,
      saveExamination,
      deleteExamination,
      saveTimetableSlot,
      deleteTimetableSlot,
      saveSubject,
      deleteSubject,
      saveDepartment,
      deleteDepartment,
      saveAdminUser,
      deleteAdminUser,
      saveStudentRoster,
      deleteStudentRoster,
      saveFacultyRoster,
      deleteFacultyRoster,
      saveLibraryMeta,
      deleteLibraryMeta,
      saveLabMeta,
      deleteLabMeta,
      resetPortalData,
    ]
  );

  return (
    <PortalDataContext.Provider value={value}>
      {children}
    </PortalDataContext.Provider>
  );
}

export function usePortalData(): PortalDataContextValue {
  const context = React.useContext(PortalDataContext);
  if (!context) {
    throw new Error("usePortalData must be used inside PortalDataProvider");
  }
  return context;
}
