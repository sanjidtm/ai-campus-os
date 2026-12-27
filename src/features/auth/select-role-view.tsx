"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  GraduationCap,
  LogIn,
  Users,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { DEMO_ACCOUNTS } from "@/data/demo-accounts";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { useLocale } from "@/i18n/use-locale";
import type { DemoRole } from "@/types";

const ROLE_ICONS: Record<DemoRole, React.ComponentType<{ className?: string }>> = {
  student: GraduationCap,
  parent: Users,
  faculty: BookOpenCheck,
  admin: Building2,
};

export function SelectRoleView() {
  const router = useRouter();
  const { session, signInWithRole, signOut } = useDemoSession();
  const { t, tf } = useLocale();
  const [selectedFeedback, setSelectedFeedback] = React.useState<string | null>(null);

  const handleSelectRole = (role: DemoRole, destination: string, displayName: string) => {
    signInWithRole(role);
    setSelectedFeedback(tf("auth.roleSelectedBody", { name: displayName, dest: destination }));
    router.push(destination);
  };

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("auth.selectEyebrow")}
        title={t("auth.selectTitle")}
        description={t("auth.selectDesc")}
        actions={
          <>
            <Link href="/login" className={buttonClasses({ variant: "outline" })}>
              <LogIn className="h-4 w-4" />
              {t("nav.login")}
            </Link>
            {session ? (
              <Button variant="ghost" onClick={signOut}>
                {t("common.signOut")}
              </Button>
            ) : null}
          </>
        }
      />

      <Alert variant="warning" title={t("auth.selectNoticeTitle")}>
        {t("auth.demoGuardNotice")}
      </Alert>

      {selectedFeedback ? (
        <Alert variant="success" title={t("auth.roleSelectedTitle")}>
          {selectedFeedback}
        </Alert>
      ) : null}

      <section
        aria-label={t("auth.rolesAria")}
        className="grid gap-5 md:grid-cols-2"
      >
        {DEMO_ACCOUNTS.map((account) => {
          const Icon = ROLE_ICONS[account.role];
          const isCurrent = session?.accountId === account.id;

          return (
            <Card
              key={account.id}
              className={
                isCurrent
                  ? "flex flex-col justify-between border-secondary ring-1 ring-secondary/40"
                  : "flex flex-col justify-between transition-shadow hover:shadow-md"
              }
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/25 dark:text-sky-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle>{account.displayName}</CardTitle>
                      <CardDescription className="font-mono text-xs text-secondary">
                        {account.email}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {isCurrent ? <Badge variant="success">{t("badge.active")}</Badge> : null}
                    <Badge variant={account.accentTone}>{t(`role.${account.role}`)}</Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {account.scopeNote}
                </p>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("auth.permittedRoutes")}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {account.accessibleRoutes.map((route) => (
                      <Badge key={route} variant="outline" className="font-mono text-[11px]">
                        {route}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="border-t border-border/70 pt-4">
                <Button
                  variant={isCurrent ? "secondary" : "default"}
                  className="w-full sm:w-auto"
                  onClick={() =>
                    handleSelectRole(
                      account.role,
                      account.homeRoute,
                      account.displayName
                    )
                  }
                >
                  {isCurrent
                    ? tf("auth.openAsRole", { role: t(`role.${account.role}`) })
                    : tf("auth.enterAsRole", { role: t(`role.${account.role}`) })}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
