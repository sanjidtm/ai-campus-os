import type { Metadata } from "next";
import { AdminLibraryView } from "@/features/admin/admin-library";
export const metadata: Metadata = { title: "Library Metadata (Demo)" };
export default function Page() { return <AdminLibraryView />; }
