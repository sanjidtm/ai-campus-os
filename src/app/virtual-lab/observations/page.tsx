import type { Metadata } from "next";
import { VirtualLabObservationsView } from "@/features/virtual-lab/virtual-lab-observations-view";
export const metadata: Metadata = { title: "Observations · Virtual Lab" };
export default function Page() { return <VirtualLabObservationsView />; }
