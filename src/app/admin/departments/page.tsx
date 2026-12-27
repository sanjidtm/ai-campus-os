import type { Metadata } from "next";
import { AdminDepartmentsView } from "@/features/admin/admin-departments";
export const metadata: Metadata = { title: "Admin Departments" };
export default function Page() { return <AdminDepartmentsView />; }
