import type { Metadata } from "next";
import { StudentExaminationsView } from "@/features/student/student-examinations";
export const metadata: Metadata = { title: "Examinations" };
export default function Page() { return <StudentExaminationsView />; }
