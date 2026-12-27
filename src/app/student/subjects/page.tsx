import type { Metadata } from "next";
import { StudentSubjectsView } from "@/features/student/student-subjects";
export const metadata: Metadata = { title: "Student Subjects" };
export default function Page() { return <StudentSubjectsView />; }
