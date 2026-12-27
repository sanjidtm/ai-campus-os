"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, KeyRound, LogIn, ShieldAlert, UserCog } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { DEMO_ACCOUNTS, findDemoAccountByEmail, ROLE_HOME_ROUTES } from "@/data/demo-accounts";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLocale } from "@/i18n/use-locale";
import { sanitizeNextPath } from "@/services/demo-auth.service";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { session, signInWithEmail, signOut } = useDemoSession();
  const { t, tf } = useLocale();

  const [email, setEmail] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passphraseError, setPassphraseError] = React.useState<string | null>(null);
  const [formFeedback, setFormFeedback] = React.useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const nextParam = sanitizeNextPath(searchParams.get("next"));

  const handleQuickFill = (accountEmail: string) => {
    setEmail(accountEmail);
    setPassphrase("demo-pass");
    setEmailError(null);
    setPassphraseError(null);
    setFormFeedback(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEmailError(null);
    setPassphraseError(null);
    setFormFeedback(null);

    const trimmedEmail = email.trim();
    let hasError = false;

    if (!trimmedEmail) {
      setEmailError(t("auth.errEmailRequired"));
      hasError = true;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError(t("auth.errEmailInvalid"));
      hasError = true;
    } else if (!findDemoAccountByEmail(trimmedEmail)) {
      setEmailError(t("auth.errEmailUnknown"));
      hasError = true;
    }

    if (passphrase.trim().length < 4) {
      setPassphraseError(t("auth.errPassphraseShort"));
      hasError = true;
    }

    if (hasError) {
      setFormFeedback({
        type: "error",
        message: t("common.fixHighlightedFields"),
      });
      return;
    }

    const created = signInWithEmail(trimmedEmail);
    if (!created) {
      setFormFeedback({
        type: "error",
        message: t("auth.errStartSession"),
      });
      return;
    }

    // Clear the passphrase immediately from React state so it does not linger in memory.
    setPassphrase("");

    const destination = nextParam ?? ROLE_HOME_ROUTES[created.role];
    setFormFeedback({
      type: "success",
      message: tf("auth.successRedirect", {
        name: created.displayName,
        email: created.email,
        dest: destination,
      }),
    });
    router.push(destination);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("auth.loginEyebrow")}
        title={t("auth.loginTitle")}
        description={t("auth.loginDesc")}
        actions={
          <Link href="/select-role" className={buttonClasses({ variant: "outline" })}>
            <UserCog className="h-4 w-4" />
            {t("nav.selectRole")}
          </Link>
        }
      />

      <Alert variant="warning" title={t("auth.clientSideOnlyTitle")}>
        {t("auth.demoGuardNotice")} {t("auth.noPasswordStored")}
      </Alert>

      {nextParam ? (
        <Alert variant="info" title={t("auth.signInRequiredAlert")}>
          {tf("auth.redirectNotice", { next: nextParam })}
        </Alert>
      ) : null}

      {session ? (
        <Alert variant="success" title={t("auth.activeSessionTitle")}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              {tf("auth.activeSessionBody", {
                name: session.displayName,
                email: session.email,
              })}
            </span>
            <div className="flex flex-wrap gap-2">
              <Link
                href={ROLE_HOME_ROUTES[session.role]}
                className={buttonClasses({ variant: "secondary", size: "sm" })}
              >
                {tf("auth.openRoleShell", { role: t(`role.${session.role}`) })} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Button variant="outline" size="sm" onClick={signOut}>
                {t("common.signOut")}
              </Button>
            </div>
          </div>
        </Alert>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LogIn className="h-5 w-5 text-secondary shrink-0" />
              {t("auth.formTitle")}
            </CardTitle>
            <CardDescription>{t("auth.formDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {formFeedback ? (
                <Alert
                  variant={formFeedback.type === "success" ? "success" : "destructive"}
                  title={formFeedback.type === "success" ? t("auth.successTitle") : t("common.validationError")}
                >
                  {formFeedback.message}
                </Alert>
              ) : null}

              <div className="space-y-1.5">
                <Label htmlFor="login-email">{t("auth.emailLabel")}</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="student@demo.edu"
                  value={email}
                  hasError={Boolean(emailError)}
                  aria-describedby={emailError ? "login-email-error" : "login-email-hint"}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (emailError) setEmailError(null);
                  }}
                />
                {emailError ? (
                  <p id="login-email-error" role="alert" className="text-xs font-medium text-danger">
                    {emailError}
                  </p>
                ) : (
                  <p id="login-email-hint" className="text-xs text-muted-foreground">
                    {t("auth.emailHint")}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label htmlFor="login-passphrase">{t("auth.passphraseLabel")}</Label>
                  <Link
                    href="/forgot-password"
                    className={buttonClasses({ variant: "link", size: "sm" })}
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    {t("auth.forgotLink")}
                  </Link>
                </div>
                <Input
                  id="login-passphrase"
                  type="password"
                  autoComplete="off"
                  placeholder={t("auth.passphrasePlaceholder")}
                  value={passphrase}
                  hasError={Boolean(passphraseError)}
                  aria-describedby={
                    passphraseError ? "login-pass-error" : "login-pass-hint"
                  }
                  onChange={(event) => {
                    setPassphrase(event.target.value);
                    if (passphraseError) setPassphraseError(null);
                  }}
                />
                {passphraseError ? (
                  <p id="login-pass-error" role="alert" className="text-xs font-medium text-danger">
                    {passphraseError}
                  </p>
                ) : (
                  <p id="login-pass-hint" className="text-xs text-muted-foreground">
                    {t("auth.passphraseHint")}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button type="submit" variant="default">
                  <LogIn className="h-4 w-4" />
                  {t("auth.continueBtn")}
                </Button>
                <Link
                  href="/select-role"
                  className={buttonClasses({ variant: "outline" })}
                >
                  {t("auth.chooseRoleBtn")}
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-accent shrink-0" />
              {t("auth.quickFillTitle")}
            </CardTitle>
            <CardDescription>{t("auth.quickFillDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {DEMO_ACCOUNTS.map((account) => (
              <div
                key={account.id}
                className="flex flex-col gap-2 rounded-xl border border-border bg-background/60 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {account.displayName}
                    </p>
                    <p className="font-mono text-xs text-secondary break-all">{account.email}</p>
                  </div>
                  <Badge variant={account.accentTone} className="shrink-0">
                    {t(`role.${account.role}`)}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {account.scopeNote}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickFill(account.email)}
                  >
                    {t("auth.useInForm")}
                  </Button>
                  <Link
                    href="/select-role"
                    className={buttonClasses({ variant: "ghost", size: "sm" })}
                  >
                    {t("auth.instantSwitch")}
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
