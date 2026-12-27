import { calculateAttendancePercentage } from "@/lib/attendance";
import type {
  PortalAttendanceRecord,
  PortalSubject,
  ResultItem,
  SubjectAttendanceStat,
} from "@/types";

export function computeOverallAttendance(
  records: readonly PortalAttendanceRecord[]
): { presentClasses: number; totalConductedClasses: number; percentage: number } {
  const totalConductedClasses = records.length;
  const presentClasses = records.filter((item) => item.status === "present").length;
  return {
    presentClasses,
    totalConductedClasses,
    percentage: calculateAttendancePercentage(presentClasses, totalConductedClasses),
  };
}

export function computeSubjectWiseAttendance(
  subjects: readonly PortalSubject[],
  records: readonly PortalAttendanceRecord[]
): SubjectAttendanceStat[] {
  return subjects.map((subject) => {
    const subjectRecords = records.filter((item) => item.subjectId === subject.id);
    const totalConductedClasses = subjectRecords.length;
    const presentClasses = subjectRecords.filter((item) => item.status === "present").length;
    return {
      subjectId: subject.id,
      subjectCode: subject.code,
      subjectTitle: subject.title,
      presentClasses,
      totalConductedClasses,
      percentage: calculateAttendancePercentage(presentClasses, totalConductedClasses),
    };
  });
}

export function computeAverageResultPercentage(
  results: readonly ResultItem[]
): number {
  if (results.length === 0) return 0;
  const totalScore = results.reduce((sum, item) => sum + item.score, 0);
  const totalMax = results.reduce((sum, item) => sum + item.maxScore, 0);
  if (totalMax <= 0) return 0;
  return Number(((totalScore / totalMax) * 100).toFixed(1));
}
