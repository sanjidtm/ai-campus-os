import type { Metadata } from "next";
import { FacultyAssignmentsView } from "@/features/faculty/faculty-assignments";
export const metadata: Metadata = { title: "Faculty Assignments" };
export default function Page() { return <FacultyAssignmentsView />; }
