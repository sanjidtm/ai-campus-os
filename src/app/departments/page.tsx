import type { Metadata } from "next";
import { DepartmentsView } from "@/features/public/departments-view";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Departments overview featuring the configurable Electrical Department pilot (PILOT-EE) and future expansion templates.",
};

export default function DepartmentsPage() {
  return <DepartmentsView />;
}
