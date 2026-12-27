import type { Metadata } from "next";
import { AdminSettingsReportsView } from "@/features/admin/admin-settings-reports";
export const metadata: Metadata = { title: "Settings & Reports" };
export default function Page() { return <AdminSettingsReportsView />; }
