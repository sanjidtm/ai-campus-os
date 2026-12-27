import type { Metadata } from "next";
import { FacultyDashboardView } from "@/features/faculty/faculty-dashboard";
export const metadata: Metadata = { title: "Faculty Dashboard" };
export default function Page() { return <FacultyDashboardView />; }
