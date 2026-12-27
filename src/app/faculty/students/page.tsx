import type { Metadata } from "next";
import { FacultyStudentsView } from "@/features/faculty/faculty-students";
export const metadata: Metadata = { title: "Assigned Students" };
export default function Page() { return <FacultyStudentsView />; }
