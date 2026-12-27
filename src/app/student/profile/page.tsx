import type { Metadata } from "next";
import { StudentProfileView } from "@/features/student/student-profile";
export const metadata: Metadata = { title: "Student Profile" };
export default function Page() { return <StudentProfileView />; }
