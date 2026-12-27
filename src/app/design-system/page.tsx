import type { Metadata } from "next";
import { DesignSystemShowcase } from "@/features/foundation/design-system-showcase";

export const metadata: Metadata = {
  title: "Design System",
  description: "AI Campus OS design tokens, typography, and reusable accessible UI primitives.",
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
