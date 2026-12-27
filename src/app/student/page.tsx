import type { Metadata } from "next";
import { StudentDashboardView } from "@/features/student/student-dashboard";
export const metadata: Metadata = { title: "Student Dashboard" };
export default function Page() { return <StudentDashboardView />; }
