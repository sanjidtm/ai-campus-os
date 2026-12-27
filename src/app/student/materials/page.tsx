import type { Metadata } from "next";
import { StudentMaterialsView } from "@/features/student/student-materials";
export const metadata: Metadata = { title: "Study Materials" };
export default function Page() { return <StudentMaterialsView />; }
