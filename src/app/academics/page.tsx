import type { Metadata } from "next";
import { AcademicsView } from "@/features/public/academics-view";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Configurable academic programme templates, 8-semester pilot outline, and shared attendance calculation standard.",
};

export default function AcademicsPage() {
  return <AcademicsView />;
}
