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
  const { t } = useLocale();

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
      setEmailError("Please enter one of the fictional @demo.edu accounts.");
      hasError = true;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address.");
      hasError = true;
    } else if (!findDemoAccountByEmail(trimmedEmail)) {
      setEmailError(
        "Unrecognized demo email. Use student@demo.edu, parent@demo.edu, faculty@demo.edu, or admin@demo.edu."
      );
      hasError = true;
    }

    if (passphrase.trim().length < 4) {
      setPassphraseError(
        "Enter any sample passphrase of at least 4 characters (never saved or transmitted)."
      );
      hasError = true;
    }

    if (hasError) {
      setFormFeedback({
        type: "error",
        message: "Please fix the highlighted fields before continuing.",
      });
      return;
    }

    const created = signInWithEmail(trimmedEmail);
    if (!created) {
      setFormFeedback({
        type: "error",
        message: "Unable to start demo session for that account.",
      });
      return;
    }

    // Clear the passphrase immediately from React state so it does not linger in memory.
    setPassphrase("");

    const destination = nextParam ?? ROLE_HOME_ROUTES[created.role];
    setFormFeedback({
      type: "success",
      message: `Signed in as ${created.displayName} (${created.email}). Redirecting to ${destination}...`,
    });
    router.push(destination);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow="Milestone 2 · Authentication (Demo)"
        title="Demo Sign In"
        description="Select a fictional campus persona or sign in with one of the reserved @demo.edu demo accounts to explore role-aware navigation and protected route shells."
        actions={
          <Link href="/select-role" className={buttonClasses({ variant: "outline" })}>
            <UserCog className="h-4 w-4" />
            {t("nav.selectRole")}
          </Link>
        }
      />

      <Alert variant="warning" title="Client-Side Demo Only">
        {t("auth.demoGuardNotice")} {t("auth.noPasswordStored")}
      </Alert>

      {nextParam ? (
        <Alert variant="info" title="Sign in required">
          After signing in, you will be routed back to{" "}
          <span className="font-mono font-semibold text-foreground">{nextParam}</span>{" "}
          (where role access rules apply).
        </Alert>
      ) : null}

      {session ? (
        <Alert variant="success" title="Active Demo Session">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Currently signed in as <strong>{session.displayName}</strong> (
              <span className="font-mono">{session.email}</span>).
            </span>
            <div className="flex flex-wrap gap-2">
              <Link
                href={ROLE_HOME_ROUTES[session.role]}
                className={buttonClasses({ variant: "secondary", size: "sm" })}
              >
                Open {session.role} shell <ArrowRight className="h-3.5 w-3.5" />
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
              <LogIn className="h-5 w-5 text-secondary" />
              Sign in with a fictional demo account
            </CardTitle>
            <CardDescription>
              Any 4+ character sample passphrase is accepted in DEMO MODE and is never stored.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {formFeedback ? (
                <Alert
                  variant={formFeedback.type === "success" ? "success" : "destructive"}
                  title={formFeedback.type === "success" ? "Demo Sign-In Successful" : "Validation Error"}
                >
                  {formFeedback.message}
                </Alert>
              ) : null}

              <div className="space-y-1.5">
                <Label htmlFor="login-email">Demo Account Email</Label>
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
                    Use one of the four fictional accounts listed alongside.
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="login-passphrase">Sample Demo Passphrase</Label>
                  <Link
                    href="/forgot-password"
                    className={buttonClasses({ variant: "link", size: "sm" })}
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="login-passphrase"
                  type="password"
                  autoComplete="off"
                  placeholder="Enter any 4+ character sample value"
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
                    Not checked against a backend and never saved to localStorage.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button type="submit" variant="default">
                  <LogIn className="h-4 w-4" />
                  Continue to Demo Portal
                </Button>
                <Link
                  href="/select-role"
                  className={buttonClasses({ variant: "outline" })}
                >
                  Choose Role Instead
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-accent" />
              Quick-fill Demo Accounts
            </CardTitle>
            <CardDescription>
              Click any fictional identity below to fill the login form.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {DEMO_ACCOUNTS.map((account) => (
              <div
                key={account.id}
                className="flex flex-col gap-2 rounded-xl border border-border bg-background/60 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {account.displayName}
                    </p>
                    <p className="font-mono text-xs text-secondary">{account.email}</p>
                  </div>
                  <Badge variant={account.accentTone}>{account.shortLabel}</Badge>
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
                    Use in form
                  </Button>
                  <Link
                    href="/select-role"
                    className={buttonClasses({ variant: "ghost", size: "sm" })}
                  >
                    Instant switch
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
