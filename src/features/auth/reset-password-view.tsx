"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, LogIn, RefreshCcw } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { useLocale } from "@/i18n/use-locale";

export function ResetPasswordView() {
  const { t } = useLocale();
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [newPasswordError, setNewPasswordError] = React.useState<string | null>(null);
  const [confirmError, setConfirmError] = React.useState<string | null>(null);
  const [completed, setCompleted] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewPasswordError(null);
    setConfirmError(null);
    setCompleted(false);

    let hasError = false;
    if (newPassword.length < 8) {
      setNewPasswordError("Sample passphrase must be at least 8 characters long.");
      hasError = true;
    }
    if (!confirmPassword) {
      setConfirmError("Please confirm the sample passphrase.");
      hasError = true;
    } else if (newPassword !== confirmPassword) {
      setConfirmError("The two sample passphrases do not match.");
      hasError = true;
    }

    if (hasError) return;

    // Immediately clear inputs so no password value remains in client memory or storage.
    setNewPassword("");
    setConfirmPassword("");
    setCompleted(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Milestone 2 · Authentication (Demo)"
        title="Reset Password (Demo Flow)"
        description="Demonstrates password confirmation validation without saving or transmitting any credential."
        actions={
          <Link href="/login" className={buttonClasses({ variant: "outline" })}>
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        }
      />

      <Alert variant="info" title="No Credentials Stored">
        {t("auth.noPasswordStored")}
      </Alert>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCcw className="h-5 w-5 text-secondary" />
            Set a sample demo passphrase
          </CardTitle>
          <CardDescription>
            Minimum 8 characters with matching confirmation. Fields clear automatically upon demo submission.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {completed ? (
              <Alert variant="success" title="Demo Reset Simulated">
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 font-medium text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                    Validation succeeded — no password was saved.
                  </p>
                  <p>
                    In Phase 2, Supabase Auth will update the user&apos;s server-side
                    credentials securely.
                  </p>
                  <Link
                    href="/login"
                    className={buttonClasses({ variant: "default", size: "sm" })}
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    Return to Demo Login
                  </Link>
                </div>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="reset-new">New Sample Passphrase</Label>
              <Input
                id="reset-new"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={newPassword}
                hasError={Boolean(newPasswordError)}
                aria-describedby={newPasswordError ? "reset-new-error" : undefined}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  if (newPasswordError) setNewPasswordError(null);
                  if (completed) setCompleted(false);
                }}
              />
              {newPasswordError ? (
                <p id="reset-new-error" role="alert" className="text-xs font-medium text-danger">
                  {newPasswordError}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reset-confirm">Confirm Sample Passphrase</Label>
              <Input
                id="reset-confirm"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter sample passphrase"
                value={confirmPassword}
                hasError={Boolean(confirmError)}
                aria-describedby={confirmError ? "reset-confirm-error" : undefined}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  if (confirmError) setConfirmError(null);
                  if (completed) setCompleted(false);
                }}
              />
              {confirmError ? (
                <p id="reset-confirm-error" role="alert" className="text-xs font-medium text-danger">
                  {confirmError}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" variant="default">
                <RefreshCcw className="h-4 w-4" />
                Validate Demo Reset
              </Button>
              <Link
                href="/forgot-password"
                className={buttonClasses({ variant: "ghost" })}
              >
                Back to Forgot Password
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
