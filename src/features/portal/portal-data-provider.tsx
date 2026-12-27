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
  AssistantDemoMessage,
  LeaveRequestItem,
  ParentMessageItem,
  PersistedPortalMutations,
  PortalDemoState,
  SubjectAttendanceStat,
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
};

function mergeState(mutations: PersistedPortalMutations): PortalDemoState {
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
    assignments: INITIAL_PORTAL_DEMO_STATE.assignments.map((item) => {
      const update = mutations.assignmentUpdates?.[item.id];
      return update
        ? {
            ...item,
            status: update.status,
            submissionNote: update.submissionNote ?? item.submissionNote,
          }
        : item;
    }),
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
  averageResultPercentage: number;
  updateProfilePreferences: (next: {
    studyGoalNote: string;
    preferredStudySlot: "morning" | "afternoon" | "evening";
    reminderEnabled: boolean;
  }) => void;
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
  resetPortalData: () => void;
  getSubjectLabel: (subjectId: string) => string;
}

const PortalDataContext = React.createContext<PortalDataContextValue | null>(null);

export function PortalDataProvider({ children }: { children: React.ReactNode }) {
  const [mutations, setMutations] = React.useState<PersistedPortalMutations>(
    DEFAULT_MUTATIONS
  );

  React.useEffect(() => {
    const stored = readPortalMutations();
    if (stored) {
      setMutations({
        profileOverrides: stored.profileOverrides ?? DEFAULT_MUTATIONS.profileOverrides,
        assignmentUpdates: stored.assignmentUpdates ?? {},
        addedLeaveRequests: stored.addedLeaveRequests ?? [],
        readNotificationIds: stored.readNotificationIds ?? [],
        addedParentMessages: stored.addedParentMessages ?? [],
        assistantMessages:
          stored.assistantMessages && stored.assistantMessages.length > 0
            ? stored.assistantMessages
            : INITIAL_PORTAL_DEMO_STATE.assistantMessages,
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
        reply = `[DEMO REPLY — No Live AI] Thanks for testing the Milestone 4 sample assistant! I only return canned prototype summaries (no live LLM, PDF retrieval, or RAG). Try asking about "attendance", "assignments", or "exams".`;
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

  const resetPortalData = React.useCallback(() => {
    clearPortalMutations();
    setMutations(DEFAULT_MUTATIONS);
  }, []);

  const value = React.useMemo<PortalDataContextValue>(
    () => ({
      data,
      overallAttendance,
      subjectAttendance,
      averageResultPercentage,
      updateProfilePreferences,
      submitDemoAssignment,
      submitLeaveRequest,
      markNotificationRead,
      markAllNotificationsRead,
      sendParentMessage,
      sendAssistantPrompt,
      resetPortalData,
      getSubjectLabel,
    }),
    [
      data,
      overallAttendance,
      subjectAttendance,
      averageResultPercentage,
      updateProfilePreferences,
      submitDemoAssignment,
      submitLeaveRequest,
      markNotificationRead,
      markAllNotificationsRead,
      sendParentMessage,
      sendAssistantPrompt,
      resetPortalData,
      getSubjectLabel,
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
