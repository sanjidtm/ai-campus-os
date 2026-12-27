import type { Metadata } from "next";
import { StudentTimetableView } from "@/features/student/student-timetable";
export const metadata: Metadata = { title: "Student Timetable" };
export default function Page() { return <StudentTimetableView />; }
