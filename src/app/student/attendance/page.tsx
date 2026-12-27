import type { Metadata } from "next";
import { StudentAttendanceView } from "@/features/student/student-attendance";
export const metadata: Metadata = { title: "Student Attendance" };
export default function Page() { return <StudentAttendanceView />; }
