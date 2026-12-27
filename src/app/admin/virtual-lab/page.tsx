import type { Metadata } from "next";
import { AdminVirtualLabView } from "@/features/admin/admin-virtual-lab";
export const metadata: Metadata = { title: "Virtual Lab Metadata (Demo)" };
export default function Page() { return <AdminVirtualLabView />; }
