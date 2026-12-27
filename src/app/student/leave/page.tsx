import type { Metadata } from "next";
import { StudentLeaveView } from "@/features/student/student-leave";
export const metadata: Metadata = { title: "Leave Requests" };
export default function Page() { return <StudentLeaveView />; }
