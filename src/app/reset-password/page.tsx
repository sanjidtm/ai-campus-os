import type { Metadata } from "next";
import { ResetPasswordView } from "@/features/auth/reset-password-view";

export const metadata: Metadata = {
  title: "Reset Password (Demo)",
  description: "Simulated demo password-reset validation form (never stores credentials).",
};

export default function ResetPasswordPage() {
  return <ResetPasswordView />;
}
