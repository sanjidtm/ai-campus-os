import type { Metadata } from "next";
import { VirtualLabHomeView } from "@/features/virtual-lab/virtual-lab-home-view";
export const metadata: Metadata = { title: "AI Virtual Lab" };
export default function Page() { return <VirtualLabHomeView />; }
