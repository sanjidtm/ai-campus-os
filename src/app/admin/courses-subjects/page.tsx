import type { Metadata } from "next";
import { AdminCoursesSubjectsView } from "@/features/admin/admin-courses-subjects";
export const metadata: Metadata = { title: "Courses & Subjects" };
export default function Page() { return <AdminCoursesSubjectsView />; }
