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
      setNewPasswordError(t("auth.resetErrShort"));
      hasError = true;
    }
    if (!confirmPassword) {
      setConfirmError(t("auth.resetErrConfirmRequired"));
      hasError = true;
    } else if (newPassword !== confirmPassword) {
      setConfirmError(t("auth.resetErrMismatch"));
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
        eyebrow={t("auth.resetEyebrow")}
        title={t("auth.resetTitle")}
        description={t("auth.resetDesc")}
        actions={
          <Link href="/login" className={buttonClasses({ variant: "outline" })}>
            <ArrowLeft className="h-4 w-4" />
            {t("auth.backToLogin")}
          </Link>
        }
      />

      <Alert variant="info" title={t("auth.noCredentialsTitle")}>
        {t("auth.noPasswordStored")}
      </Alert>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCcw className="h-5 w-5 text-secondary shrink-0" />
            {t("auth.resetCardTitle")}
          </CardTitle>
          <CardDescription>{t("auth.resetCardDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {completed ? (
              <Alert variant="success" title={t("auth.resetSuccessTitle")}>
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 font-medium text-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                    {t("auth.resetSuccessHeading")}
                  </p>
                  <p>{t("auth.resetSuccessBody")}</p>
                  <Link
                    href="/login"
                    className={buttonClasses({ variant: "default", size: "sm" })}
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    {t("auth.returnToLogin")}
                  </Link>
                </div>
              </Alert>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="reset-new">{t("auth.newPassLabel")}</Label>
              <Input
                id="reset-new"
                type="password"
                autoComplete="new-password"
                placeholder={t("auth.newPassPlaceholder")}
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
              <Label htmlFor="reset-confirm">{t("auth.confirmPassLabel")}</Label>
              <Input
                id="reset-confirm"
                type="password"
                autoComplete="new-password"
                placeholder={t("auth.confirmPassPlaceholder")}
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
                {t("auth.validateResetBtn")}
              </Button>
              <Link
                href="/forgot-password"
                className={buttonClasses({ variant: "ghost" })}
              >
                {t("auth.backToForgot")}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
