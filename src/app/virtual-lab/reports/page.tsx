import type { Metadata } from "next";
import { VirtualLabReportsView } from "@/features/virtual-lab/virtual-lab-reports-view";
export const metadata: Metadata = { title: "Lab Report Demo · Virtual Lab" };
export default function Page() { return <VirtualLabReportsView />; }
