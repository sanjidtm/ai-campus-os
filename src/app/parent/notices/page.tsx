import type { Metadata } from "next";
import { ParentNoticesView } from "@/features/parent/parent-notices";
export const metadata: Metadata = { title: "Parent Notices" };
export default function Page() { return <ParentNoticesView />; }
