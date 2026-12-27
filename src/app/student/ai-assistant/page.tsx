import type { Metadata } from "next";
import { StudentAiAssistantView } from "@/features/student/student-ai-assistant";
export const metadata: Metadata = { title: "AI Assistant (Demo)" };
export default function Page() { return <StudentAiAssistantView />; }
