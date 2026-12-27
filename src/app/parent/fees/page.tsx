import type { Metadata } from "next";
import { ParentFeesView } from "@/features/parent/parent-fees";
export const metadata: Metadata = { title: "Fees Demo Status" };
export default function Page() { return <ParentFeesView />; }
