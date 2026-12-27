import type { Metadata } from "next";
import { OhmsLawSimulatorView } from "@/features/virtual-lab/ohms-law-simulator-view";
export const metadata: Metadata = { title: "Ohm's Law Simulator · Virtual Lab" };
export default function Page() { return <OhmsLawSimulatorView />; }
