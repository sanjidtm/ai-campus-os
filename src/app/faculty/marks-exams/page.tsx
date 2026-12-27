import type { Metadata } from "next";
import { FacultyMarksExamsView } from "@/features/faculty/faculty-marks-exams";
export const metadata: Metadata = { title: "Marks & Examinations" };
export default function Page() { return <FacultyMarksExamsView />; }
