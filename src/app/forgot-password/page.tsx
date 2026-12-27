import type { Metadata } from "next";
import { ForgotPasswordView } from "@/features/auth/forgot-password-view";

export const metadata: Metadata = {
  title: "Forgot Password (Demo)",
  description: "Simulated demo password-recovery request form (no emails sent).",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordView />;
}
