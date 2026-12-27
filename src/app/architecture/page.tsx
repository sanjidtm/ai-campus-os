import type { Metadata } from "next";
import { ArchitectureView } from "@/features/foundation/architecture-view";

export const metadata: Metadata = {
  title: "Architecture & Plan",
  description: "AI Campus OS modular architecture, 63-screen route map, and pilot assumptions.",
};

export default function ArchitecturePage() {
  return <ArchitectureView />;
}
