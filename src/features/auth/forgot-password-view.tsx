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
import { useLocale } from "@/i18n/use-locale";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordView() {
  const { t, tf } = useLocale();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submittedAccount, setSubmittedAccount] = React.useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmittedAccount(null);

    const trimmed = email.trim();
    if (!trimmed) {
      setError(t("auth.forgotErrRequired"));
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError(t("auth.errEmailInvalid"));
      return;
    }

    const match = findDemoAccountByEmail(trimmed);
    if (!match) {
      setError(t("auth.forgotErrUnknown"));
      return;
    }

    setSubmittedAccount(match.email);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("auth.forgotEyebrow")}
        title={t("auth.forgotTitle")}
        description={t("auth.forgotDesc")}
        actions={
          <Link href="/login" className={buttonClasses({ variant: "outline" })}>
            <ArrowLeft className="h-4 w-4" />
            {t("auth.backToLogin")}
          </Link>
        }
      />

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-secondary shrink-0" />
            {t("auth.forgotCardTitle")}
          </CardTitle>
          <CardDescription>{t("auth.forgotCardDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {submittedAccount ? (
              <Alert variant="success" title={t("auth.forgotSuccessTitle")}>
                <div className="space-y-2">
                  <p>{t("auth.forgotSuccessBody")}</p>
                  <p className="text-xs font-mono text-foreground break-all">
                    {tf("auth.matchedAccount", { email: submittedAccount })}
                  </p>
                  <Link
                    href="/reset-password"
                    className={buttonClasses({ variant: "secondary", size: "sm" })}
                  >
                    <RefreshCcw className="h-3.5 w-3.5" />
                    {t("auth.continueToReset")}
                  </Link>
                </div>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="forgot-email">{t("auth.emailLabel")}</Label>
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
                  {t("auth.forgotHint")}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" variant="default">
                <MailCheck className="h-4 w-4" />
                {t("auth.simulateRecovery")}
              </Button>
              <Link
                href="/reset-password"
                className={buttonClasses({ variant: "ghost" })}
              >
                {t("auth.openResetPassword")}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
