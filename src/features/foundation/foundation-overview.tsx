"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Languages,
  Layers,
  LayoutGrid,
  Palette,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { StatusPill } from "@/components/shared/status-pill";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { MILESTONES } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { useLocale } from "@/i18n/use-locale";

const DELIVERABLES = [
  "M1: Single Next.js App Router project with TypeScript strict mode & Tailwind CSS",
  "M1: Brand tokens (#102A43, #236B61, #F4F7FA, #D6A84F), light & dark themes, Inter & Noto Sans Malayalam",
  "M1: Responsive desktop collapsible sidebar, top header, mobile drawer & reusable UI primitives",
  "M1: Configurable pilot context, typed domain/service contracts & PWA manifest",
  "M2: Four demo auth screens (/login, /select-role, /forgot-password, /reset-password)",
  "M2: Non-sensitive DemoSessionProvider storing fictional role/account ID only (no passwords)",
  "M2: Role-aware navigation for Student, Parent, Faculty & Admin with logout and reset controls",
  "M2: Protected route shells (/student, /parent, /faculty, /admin, /library, /virtual-lab) with access-denied guard",
];

export function FoundationOverview() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />

      <PageHeader
        eyebrow={t("overview.eyebrow")}
        title={t("overview.title")}
        description={t("overview.subtitle")}
        actions={
          <>
            <Link href="/login" className={buttonClasses({ variant: "default" })}>
              {t("nav.login")}
            </Link>
            <Link href="/select-role" className={buttonClasses({ variant: "secondary" })}>
              {t("nav.selectRole")}
            </Link>
            <Link href="/design-system" className={buttonClasses({ variant: "outline" })}>
              <Palette className="h-4 w-4" />
              {t("overview.ctaDesignSystem")}
            </Link>
            <Link
              href="/architecture"
              className={buttonClasses({ variant: "ghost" })}
            >
              <Compass className="h-4 w-4" />
              {t("overview.ctaArchitecture")}
            </Link>
          </>
        }
      />

      <section
        aria-label="Foundation summary metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label={t("overview.statMilestones")}
          value="2 / 9"
          caption="Milestones 1 & 2 completed; M3–M9 await approval"
          icon={<Layers className="h-5 w-5" />}
          tone="navy"
        />
        <StatCard
          label={t("overview.statScreens")}
          value={String(SITE_CONFIG.totalBlueprintScreens)}
          caption="Across public site, auth, 4 portals, AI library & virtual lab"
          icon={<LayoutGrid className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label={t("overview.statLanguages")}
          value="EN · ML"
          caption="Inter & Noto Sans Malayalam loaded and switchable"
          icon={<Languages className="h-5 w-5" />}
          tone="gold"
        />
        <StatCard
          label={t("overview.statPilot")}
          value={INSTITUTION_CONFIG.pilotDepartment.code}
          caption={`${INSTITUTION_CONFIG.pilotDepartment.name} (configurable)`}
          icon={<Building2 className="h-5 w-5" />}
          tone="navy"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard
          title={t("overview.foundationTitle")}
          description={t("overview.foundationDesc")}
          className="lg:col-span-7"
          action={
            <Link
              href="/design-system"
              className={buttonClasses({ variant: "link", size: "sm" })}
            >
              Preview UI <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <ul className="grid gap-2.5 sm:grid-cols-1">
            {DELIVERABLES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title={t("overview.pilotTitle")}
          description={t("overview.pilotDesc")}
          className="lg:col-span-5"
          action={<Badge variant="gold">Configurable</Badge>}
        >
          <div className="space-y-4">
            <dl className="divide-y divide-border rounded-lg border border-border bg-background/60 text-sm">
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-muted-foreground">Institution</dt>
                <dd className="text-right font-medium text-foreground">
                  {INSTITUTION_CONFIG.shortName}, {INSTITUTION_CONFIG.university}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-muted-foreground">Pilot Department</dt>
                <dd className="text-right font-medium text-foreground">
                  {INSTITUTION_CONFIG.pilotDepartment.name}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-muted-foreground">Placeholder Code</dt>
                <dd className="font-mono text-xs font-semibold text-secondary">
                  {INSTITUTION_CONFIG.pilotDepartment.code}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-muted-foreground">Source Config</dt>
                <dd className="font-mono text-xs text-muted-foreground">
                  src/config/institution.ts
                </dd>
              </div>
            </dl>

            <Card className="border-accent/35 bg-accent/10 shadow-none">
              <CardContent className="flex items-start gap-2.5 p-3.5 text-xs text-foreground">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6F14] dark:text-[#F4D285]" />
                <p className="leading-relaxed text-muted-foreground">
                  Milestone 2 adds demo-only client-side authentication and protected route
                  shells. Public website, portal features, AI Library, and Virtual Lab
                  features remain locked for Milestones 3–7.
                </p>
              </CardContent>
            </Card>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title={t("overview.roadmapTitle")}
        description={t("overview.roadmapDesc")}
        action={
          <Link
            href="/architecture"
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            Full Plan <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {MILESTONES.map((milestone) => (
            <div
              key={milestone.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background/60 p-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    M{milestone.id}
                  </span>
                  <StatusPill status={milestone.status} />
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {milestone.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {milestone.scope}
                </p>
              </div>
              {milestone.screensCount ? (
                <p className="text-[11px] font-medium text-secondary">
                  {milestone.screensCount} planned main screens
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
