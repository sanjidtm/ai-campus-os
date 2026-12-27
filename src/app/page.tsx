import type { Metadata } from "next";
import { HomeView } from "@/features/public/home-view";

export const metadata: Metadata = {
  title: "AI Campus OS — Smart Campus Prototype (DEMO MODE)",
  description:
    "Public home page of AI Campus OS, a Phase 1 frontend prototype for the Institute of Engineering and Technology, University of Calicut with Electrical Department as the configurable pilot.",
};

export default function HomePage() {
  return <HomeView />;
}
