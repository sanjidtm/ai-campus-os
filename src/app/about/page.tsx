import type { Metadata } from "next";
import { AboutView } from "@/features/public/about-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the AI Campus OS Phase 1 prototype, vision, phased delivery strategy, and demo transparency policy.",
};

export default function AboutPage() {
  return <AboutView />;
}
