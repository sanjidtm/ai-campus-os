import type { Metadata } from "next";
import { VirtualLabExperimentsView } from "@/features/virtual-lab/virtual-lab-experiments-view";
export const metadata: Metadata = { title: "Experiment Catalogue · Virtual Lab" };
export default function Page() { return <VirtualLabExperimentsView />; }
