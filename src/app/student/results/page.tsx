import type { Metadata } from "next";
import { StudentResultsView } from "@/features/student/student-results";
export const metadata: Metadata = { title: "Results" };
export default function Page() { return <StudentResultsView />; }
