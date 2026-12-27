import type { Metadata } from "next";
import { LibraryBookDetailView } from "@/features/library/library-book-detail-view";

export const metadata: Metadata = { title: "Resource Detail · AI Library" };

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LibraryBookDetailView resourceId={id} />;
}
