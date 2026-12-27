import type { Metadata } from "next";
import { VirtualLabProgressView } from "@/features/virtual-lab/virtual-lab-progress-view";
export const metadata: Metadata = { title: "Progress · Virtual Lab" };
export default function Page() { return <VirtualLabProgressView />; }
