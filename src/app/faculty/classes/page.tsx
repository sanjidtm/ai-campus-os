import type { Metadata } from "next";
import { FacultyClassesView } from "@/features/faculty/faculty-classes";
export const metadata: Metadata = { title: "My Classes" };
export default function Page() { return <FacultyClassesView />; }
