import type { Metadata } from "next";
import { LibraryMyLibraryView } from "@/features/library/library-my-library-view";
export const metadata: Metadata = { title: "My Library" };
export default function Page() { return <LibraryMyLibraryView />; }
