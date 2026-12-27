"use client";

import Link from "next/link";
import { ArrowRight, Award, ClipboardList, FileText, FlaskConical, Play, RotateCcw } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { StatCard } from "@/components/shared/stat-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { useLocale } from "@/i18n/use-locale";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabHomeView() {
  return (
    <RouteGuard route="/virtual-lab" routeTitle="AI Virtual Lab" allowedRoles={LAB_ROLES}>
      <VirtualLabHomeContent />
    </RouteGuard>
  );
}

function VirtualLabHomeContent() {
  const { t, tf } = useLocale();
  const { experiments, state, progressPercent, resetVirtualLabData } = useVirtualLab();

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <PageHeader
        eyebrow={t("lab.eyebrow")}
        title={t("lab.title")}
        description={t("lab.desc")}
        actions={
          <>
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "secondary", size: "sm" })}>
              <Play className="h-4 w-4" /> {t("lab.launchSimBtn")}
            </Link>
            <Button variant="outline" size="sm" onClick={resetVirtualLabData}>
              <RotateCcw className="h-3.5 w-3.5" /> {t("lab.resetBtn")}
            </Button>
          </>
        }
      />
      <Alert variant="warning" title={t("lab.protoAlertTitle")}>
        {t("lab.protoAlertBody")}
      </Alert>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("lab.kpiTemplates")} value={String(experiments.length)} caption={t("lab.kpiTemplatesCaption")} icon={<FlaskConical className="h-5 w-5" />} tone="navy" />
        <StatCard label={t("lab.kpiObs")} value={String(state.observations.length)} caption={t("lab.kpiObsCaption")} icon={<ClipboardList className="h-5 w-5" />} tone="teal" />
        <StatCard label={t("lab.kpiReports")} value={String(state.reportGeneratedCount)} caption={state.lastReportAt ? tf("lab.kpiLast", { date: state.lastReportAt }) : t("lab.kpiNoneYet")} icon={<FileText className="h-5 w-5" />} tone="gold" />
        <StatCard label={t("lab.kpiProgress")} value={`${progressPercent}%`} caption={t("lab.kpiProgressCaption")} icon={<Award className="h-5 w-5" />} tone="teal" />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title={t("lab.featuredTitle")} action={<Badge variant="success">{t("lab.liveFormulaBadge")}</Badge>}>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {t("lab.featuredBody")}
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/virtual-lab/simulator/ohms-law" className={buttonClasses({ variant: "default" })}>
              {t("lab.openSimBtn")} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/virtual-lab/experiment/exp-ohms-law" className={buttonClasses({ variant: "outline" })}>
              {t("lab.readInstrBtn")}
            </Link>
          </div>
        </SectionCard>

        <SectionCard title={t("lab.shortcutsTitle")}>
          <div className="grid gap-2">
            <Link href="/virtual-lab/experiments" className={buttonClasses({ variant: "outline", className: "justify-between" })}>
              <span className="truncate">{t("lab.goCatalogue")}</span> <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link href="/virtual-lab/observations" className={buttonClasses({ variant: "outline", className: "justify-between" })}>
              <span className="truncate">{tf("lab.goObs", { count: state.observations.length })}</span> <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link href="/virtual-lab/reports" className={buttonClasses({ variant: "outline", className: "justify-between" })}>
              <span className="truncate">{t("lab.goReports")}</span> <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link href="/virtual-lab/progress" className={buttonClasses({ variant: "secondary", className: "justify-between" })}>
              <span className="truncate">{tf("lab.goProgress", { pct: progressPercent })}</span> <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
