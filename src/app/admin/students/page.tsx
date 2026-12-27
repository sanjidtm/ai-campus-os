import type { Metadata } from "next";
import { AdminStudentsView } from "@/features/admin/admin-students";
export const metadata: Metadata = { title: "Admin Students" };
export default function Page() { return <AdminStudentsView />; }
