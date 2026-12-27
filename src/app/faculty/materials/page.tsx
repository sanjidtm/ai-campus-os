import type { Metadata } from "next";
import { FacultyMaterialsView } from "@/features/faculty/faculty-materials";
export const metadata: Metadata = { title: "Faculty Study Materials" };
export default function Page() { return <FacultyMaterialsView />; }
