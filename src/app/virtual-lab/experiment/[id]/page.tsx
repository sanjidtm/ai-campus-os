import type { Metadata } from "next";
import { VirtualLabDetailView } from "@/features/virtual-lab/virtual-lab-detail-view";

export const metadata: Metadata = { title: "Experiment Detail · Virtual Lab" };

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VirtualLabDetailView experimentId={id} />;
}
