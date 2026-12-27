import type { Metadata } from "next";
import { LibraryAiChatView } from "@/features/library/library-ai-chat-view";
export const metadata: Metadata = { title: "Sample AI Library Chat" };
export default function Page() { return <LibraryAiChatView />; }
