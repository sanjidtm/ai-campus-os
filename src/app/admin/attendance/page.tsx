import type { Metadata } from "next";
import { AdminAttendanceView } from "@/features/admin/admin-attendance";
export const metadata: Metadata = { title: "Attendance Overview" };
export default function Page() { return <AdminAttendanceView />; }
