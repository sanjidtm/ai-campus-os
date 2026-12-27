import type { Metadata } from "next";
import { AdminTimetableView } from "@/features/admin/admin-timetable";
export const metadata: Metadata = { title: "Timetable Management" };
export default function Page() { return <AdminTimetableView />; }
