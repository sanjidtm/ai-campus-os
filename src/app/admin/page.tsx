import type { Metadata } from "next";
import { PROTECTED_SHELLS } from "@/config/portal-shells";
import { PortalShellView } from "@/features/auth/portal-shell-view";

export const metadata: Metadata = {
  title: "Admin Portal Shell",
  description: "Protected demo route shell for the Central Admin Portal (Milestone 5 target).",
};

export default function AdminShellPage() {
  return <PortalShellView config={PROTECTED_SHELLS.admin} />;
}
