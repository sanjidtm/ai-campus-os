import type { Metadata } from "next";
import { SelectRoleView } from "@/features/auth/select-role-view";

export const metadata: Metadata = {
  title: "Select Demo Role",
  description: "Switch between fictional Student, Parent, Faculty, and Admin demo roles.",
};

export default function SelectRolePage() {
  return <SelectRoleView />;
}
