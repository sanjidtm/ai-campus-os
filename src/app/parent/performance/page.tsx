import type { Metadata } from "next";
import { ParentPerformanceView } from "@/features/parent/parent-performance";
export const metadata: Metadata = { title: "Linked Student Performance" };
export default function Page() { return <ParentPerformanceView />; }
