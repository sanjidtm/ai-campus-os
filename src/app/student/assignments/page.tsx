import type { Metadata } from "next";
import { StudentAssignmentsView } from "@/features/student/student-assignments";
export const metadata: Metadata = { title: "Student Assignments" };
export default function Page() { return <StudentAssignmentsView />; }
