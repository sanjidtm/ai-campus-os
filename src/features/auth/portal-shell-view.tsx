"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  LogOut,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { DEMO_ACCOUNTS } from "@/data/demo-accounts";
import { useDemoSession } from "@/features/auth/demo-session-provider";
import { RouteGuard } from "@/features/auth/route-guard";
import { useLocale } from "@/i18n/use-locale";
import type { ProtectedShellConfig } from "@/types";

export function PortalShellView({ config }: { config: ProtectedShellConfig }) {
  return (
    <RouteGuard
      route={config.route}
      routeTitle={config.title}
      allowedRoles={config.allowedRoles}
    >
      <PortalShellContent config={config} />
    </RouteGuard>
  );
}

function PortalShellContent({ config }: { config: ProtectedShellConfig }) {
  const { session, signOut } = useDemoSession();
  const { t } = useLocale();
  const activeAccount = DEMO_ACCOUNTS.find((item) => item.id === session?.accountId);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={`Protected Route Shell · Milestone ${config.milestone} Target`}
        title={config.title}
        description={config.summary}
        actions={
          <>
            <Link href="/select-role" className={buttonClasses({ variant: "outline" })}>
              <UserCog className="h-4 w-4" />
              {t("common.switchRole")}
            </Link>
            <Button variant="ghost" onClick={signOut}>
              <LogOut className="h-4 w-4" />
              {t("common.signOut")}
            </Button>
          </>
        }
      />

      <Alert variant="warning" title="Demo-Only Client-Side Routing">
        {t("auth.demoGuardNotice")}
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Demo Role"
          value={session ? session.role.toUpperCase() : "—"}
          caption={session?.email ?? ""}
          icon={<ShieldCheck className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Route Prefix"
          value={config.route}
          caption="Protected client-side shell"
          icon={<Compass className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label="Planned Main Screens"
          value={String(config.plannedScreenCount)}
          caption={`Scheduled for Milestone ${config.milestone}`}
          icon={<CheckCircle2 className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label="Pilot Department"
          value={INSTITUTION_CONFIG.pilotDepartment.code}
          caption={INSTITUTION_CONFIG.pilotDepartment.name}
          icon={<ShieldCheck className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={`Planned for Milestone ${config.milestone}`}
          description="No portal features are implemented yet — this shell verifies role-aware routing and demo session protection only."
          className="lg:col-span-7"
          action={<Badge variant="gold">Coming in M{config.milestone}</Badge>}
        >
          <ul className="space-y-2.5">
            {config.plannedFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-background/60 px-3.5 py-2.5 text-sm text-foreground"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title="Role Scope & Session Details"
          description="Only non-sensitive fictional identifiers are held in browser state."
          className="lg:col-span-5"
        >
          <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
            <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Account ID</dt>
              <dd className="font-mono text-xs text-foreground">
                {session?.accountId}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="font-mono text-xs text-secondary">{session?.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
              <dt className="text-muted-foreground">Allowed Roles</dt>
              <dd className="flex flex-wrap justify-end gap-1">
                {config.allowedRoles.map((role) => (
                  <Badge key={role} variant="navy" className="capitalize">
                    {role}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
            {config.scopeBoundaryNote}
          </p>

          {activeAccount && activeAccount.accessibleRoutes.length > 1 ? (
            <div className="mt-4 space-y-2 border-t border-border pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Permitted Shells for Your Role
              </p>
              <div className="flex flex-wrap gap-2">
                {activeAccount.accessibleRoutes.map((route) => (
                  <Link
                    key={route}
                    href={route}
                    className={buttonClasses({
                      variant: route === config.route ? "secondary" : "outline",
                      size: "sm",
                    })}
                  >
                    {route}
                    {route === config.route ? null : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
            <Link
              href="/architecture"
              className={buttonClasses({ variant: "link", size: "sm" })}
            >
              View 63-Screen Plan <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
