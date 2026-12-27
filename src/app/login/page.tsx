import * as React from "react";
import type { Metadata } from "next";
import { Skeleton } from "@/components/ui/skeleton";
import { LoginView } from "@/features/auth/login-view";

export const metadata: Metadata = {
  title: "Demo Login",
  description: "Demo sign-in using fictional @demo.edu accounts (DEMO MODE only).",
};

export default function LoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      }
    >
      <LoginView />
    </React.Suspense>
  );
}
