import type { Metadata } from "next";
import { ParentDashboardView } from "@/features/parent/parent-dashboard";
export const metadata: Metadata = { title: "Parent Dashboard" };
export default function Page() { return <ParentDashboardView />; }
