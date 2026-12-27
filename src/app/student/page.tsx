import type { Metadata } from "next";
import { PROTECTED_SHELLS } from "@/config/portal-shells";
import { PortalShellView } from "@/features/auth/portal-shell-view";

export const metadata: Metadata = {
  title: "Student Portal Shell",
  description: "Protected demo route shell for the Student Portal (Milestone 4 target).",
};

export default function StudentShellPage() {
  return <PortalShellView config={PROTECTED_SHELLS.student} />;
}
