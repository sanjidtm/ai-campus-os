import type { Metadata } from "next";
import { PROTECTED_SHELLS } from "@/config/portal-shells";
import { PortalShellView } from "@/features/auth/portal-shell-view";

export const metadata: Metadata = {
  title: "AI Virtual Lab Shell",
  description: "Protected demo route shell for the AI Virtual Lab (Milestone 7 target).",
};

export default function VirtualLabShellPage() {
  return <PortalShellView config={PROTECTED_SHELLS["virtual-lab"]} />;
}
