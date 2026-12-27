import type { Metadata } from "next";
import { AdminExaminationsView } from "@/features/admin/admin-examinations";
export const metadata: Metadata = { title: "Admin Examinations" };
export default function Page() { return <AdminExaminationsView />; }
