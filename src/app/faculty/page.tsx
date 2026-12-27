import type { Metadata } from "next";
import { PROTECTED_SHELLS } from "@/config/portal-shells";
import { PortalShellView } from "@/features/auth/portal-shell-view";

export const metadata: Metadata = {
  title: "Faculty Portal Shell",
  description: "Protected demo route shell for the Faculty Portal (Milestone 5 target).",
};

export default function FacultyShellPage() {
  return <PortalShellView config={PROTECTED_SHELLS.faculty} />;
}
