import type { Metadata } from "next";
import { ParentMessagesView } from "@/features/parent/parent-messages";
export const metadata: Metadata = { title: "Faculty Communication Demo" };
export default function Page() { return <ParentMessagesView />; }
