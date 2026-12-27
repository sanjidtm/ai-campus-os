"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, MailCheck, RefreshCcw } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { findDemoAccountByEmail } from "@/data/demo-accounts";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordView() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submittedAccount, setSubmittedAccount] = React.useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmittedAccount(null);

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your fictional @demo.edu email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    const match = findDemoAccountByEmail(trimmed);
    if (!match) {
      setError(
        "No fictional demo account matches that email. Try student@demo.edu, parent@demo.edu, faculty@demo.edu, or admin@demo.edu."
      );
      return;
    }

    setSubmittedAccount(match.email);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Milestone 2 · Authentication (Demo)"
        title="Forgot Password (Demo Flow)"
        description="Simulates a password-recovery request with field-level validation. No emails are ever sent in Phase 1."
        actions={
          <Link href="/login" className={buttonClasses({ variant: "outline" })}>
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        }
      />

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-secondary" />
            Request a demo recovery link
          </CardTitle>
          <CardDescription>
            Enter one of the four fictional @demo.edu identities to preview the recovery confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {submittedAccount ? (
              <Alert variant="success" title="Demo Recovery Simulated">
                <div className="space-y-2">
                  <p>
                    No email was actually sent, because this app is in{" "}
                    <strong>DEMO MODE</strong>. In Phase 2, Supabase Auth will deliver a
                    real recovery link to verified users.
                  </p>
                  <p className="text-xs font-mono text-foreground">
                    Matched fictional account: {submittedAccount}
                  </p>
                  <Link
                    href="/reset-password"
                    className={buttonClasses({ variant: "secondary", size: "sm" })}
                  >
                    <RefreshCcw className="h-3.5 w-3.5" />
                    Continue to Demo Reset Screen
                  </Link>
                </div>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="forgot-email">Demo Account Email</Label>
              <Input
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="faculty@demo.edu"
                value={email}
                hasError={Boolean(error)}
                aria-describedby={error ? "forgot-email-error" : "forgot-email-hint"}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(null);
                }}
              />
              {error ? (
                <p id="forgot-email-error" role="alert" className="text-xs font-medium text-danger">
                  {error}
                </p>
              ) : (
                <p id="forgot-email-hint" className="text-xs text-muted-foreground">
                  Example: student@demo.edu, parent@demo.edu, faculty@demo.edu, admin@demo.edu
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" variant="default">
                <MailCheck className="h-4 w-4" />
                Simulate Recovery Request
              </Button>
              <Link
                href="/reset-password"
                className={buttonClasses({ variant: "ghost" })}
              >
                Open Reset Password
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
