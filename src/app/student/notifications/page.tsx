import type { Metadata } from "next";
import { StudentNotificationsView } from "@/features/student/student-notifications";
export const metadata: Metadata = { title: "Notifications" };
export default function Page() { return <StudentNotificationsView />; }
