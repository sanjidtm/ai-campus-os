"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, LogIn, ShieldOff, UserCog } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { ROLE_HOME_ROUTES } from "@/data/demo-accounts";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLocale } from "@/i18n/use-locale";
import type { DemoRole } from "@/types";

interface RouteGuardProps {
  route: string;
  routeTitle: string;
  allowedRoles: readonly DemoRole[];
  children: React.ReactNode;
}

export function RouteGuard({
  route,
  routeTitle,
  allowedRoles,
  children,
}: RouteGuardProps) {
  const router = useRouter();
  const { session, isHydrated, signOut } = useDemoSession();
  const { t, tf } = useLocale();

  React.useEffect(() => {
    if (isHydrated && !session) {
      const loginUrl = `/login?next=${encodeURIComponent(route)}`;
      router.replace(loginUrl);
    }
  }, [isHydrated, session, route, router]);

  if (!isHydrated) {
    return (
      <div className="space-y-4 py-4" aria-busy="true" aria-label={t("auth.checkingSession")}>
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-32 w-full rounded-xl" />
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-40 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex flex-col gap-6 py-4">
        <DemoModeBanner compact />
        <Card className="max-w-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              {t("auth.signInRequiredTitle")}
            </CardTitle>
            <CardDescription>{t("auth.signInRequiredDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="warning" title={t("auth.redirectingToLogin")}>
              {t("auth.demoGuardNotice")}
            </Alert>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={`/login?next=${encodeURIComponent(route)}`}
                className={buttonClasses({ variant: "default" })}
              >
                <LogIn className="h-4 w-4" />
                {t("auth.goToDemoLogin")}
              </Link>
              <Link
                href="/select-role"
                className={buttonClasses({ variant: "outline" })}
              >
                <UserCog className="h-4 w-4" />
                {t("auth.selectDemoRole")}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!allowedRoles.includes(session.role)) {
    const homeRoute = ROLE_HOME_ROUTES[session.role];
    return (
      <div className="flex flex-col gap-6 py-4">
        <DemoModeBanner />
        <Card className="max-w-2xl border-danger/35">
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-danger/10 text-danger">
                <ShieldOff className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>{t("auth.accessDeniedTitle")}</CardTitle>
                <CardDescription>{t("auth.accessDeniedDesc")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 rounded-xl border border-border bg-background/60 p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t("auth.requestedRoute")}
                </p>
                <p className="mt-1 font-semibold text-foreground">{routeTitle}</p>
                <p className="font-mono text-xs text-secondary break-all">{route}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t("auth.activeFictionalRole")}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge variant="gold" className="capitalize">
                    {t(`role.${session.role}`)}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground break-all">
                    {session.email}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {tf("auth.allowedRolesFor", { route })}
              </p>
              <div className="flex flex-wrap gap-2">
                {allowedRoles.map((role) => (
                  <Badge key={role} variant="navy" className="capitalize">
                    {t(`role.${role}`)}
                  </Badge>
                ))}
              </div>
            </div>

            <Alert variant="warning" title={t("auth.clientSideGuardTitle")}>
              {t("auth.demoGuardNotice")}
            </Alert>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link href={homeRoute} className={buttonClasses({ variant: "default" })}>
                {t("auth.returnToMyPortal")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/select-role"
                className={buttonClasses({ variant: "outline" })}
              >
                <UserCog className="h-4 w-4" />
                {t("common.switchRole")}
              </Link>
              <Button variant="ghost" onClick={signOut}>
                {t("common.signOut")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
