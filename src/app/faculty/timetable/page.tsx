import type { Metadata } from "next";
import { FacultyTimetableView } from "@/features/faculty/faculty-timetable";
export const metadata: Metadata = { title: "Faculty Timetable" };
export default function Page() { return <FacultyTimetableView />; }
