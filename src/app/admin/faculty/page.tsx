import type { Metadata } from "next";
import { AdminFacultyView } from "@/features/admin/admin-faculty";
export const metadata: Metadata = { title: "Admin Faculty" };
export default function Page() { return <AdminFacultyView />; }
