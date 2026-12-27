import type { Metadata } from "next";
import { FacultyAiAssistantView } from "@/features/faculty/faculty-ai-assistant";
export const metadata: Metadata = { title: "AI Teaching Assistant (Demo)" };
export default function Page() { return <FacultyAiAssistantView />; }
