import type { Metadata } from "next";
import { FacultyDirectoryView } from "@/features/public/faculty-directory-view";

export const metadata: Metadata = {
  title: "Faculty Directory (Demo)",
  description:
    "Searchable directory of strictly fictional demo faculty profiles — no real staff identities used.",
};

export default function FacultyDirectoryPage() {
  return <FacultyDirectoryView />;
}
