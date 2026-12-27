import type { Metadata } from "next";
import { PROTECTED_SHELLS } from "@/config/portal-shells";
import { PortalShellView } from "@/features/auth/portal-shell-view";

export const metadata: Metadata = {
  title: "AI Digital Library Shell",
  description: "Protected demo route shell for the AI Digital Library (Milestone 6 target).",
};

export default function LibraryShellPage() {
  return <PortalShellView config={PROTECTED_SHELLS.library} />;
}
