import type { Metadata } from "next";
import { ParentAttendanceView } from "@/features/parent/parent-attendance";
export const metadata: Metadata = { title: "Linked Student Attendance" };
export default function Page() { return <ParentAttendanceView />; }
