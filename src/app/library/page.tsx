import type { Metadata } from "next";
import { LibraryHomeView } from "@/features/library/library-home-view";
export const metadata: Metadata = { title: "AI Digital Library" };
export default function Page() { return <LibraryHomeView />; }
