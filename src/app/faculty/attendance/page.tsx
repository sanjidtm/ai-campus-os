import type { Metadata } from "next";
import { FacultyAttendanceView } from "@/features/faculty/faculty-attendance";
export const metadata: Metadata = { title: "Mark Attendance" };
export default function Page() { return <FacultyAttendanceView />; }
