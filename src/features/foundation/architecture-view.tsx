"use client";

import { Database, Layers, ShieldCheck, Wrench } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { PageHeader } from "@/components/shared/page-header";
import { ResponsiveTableRegion } from "@/components/shared/responsive-table";
import { SectionCard } from "@/components/shared/section-card";
import { StatusPill } from "@/components/shared/status-pill";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { BLUEPRINT_AREAS } from "@/config/navigation";
import { useLocale } from "@/i18n/use-locale";

const ARCHITECTURE_LAYERS = [
  {
    icon: Layers,
    title: "Thin App Router Routes",
    path: "src/app/**",
    detail: "Route files stay minimal — metadata, layout composition, and feature entry points.",
  },
  {
    icon: Wrench,
    title: "Feature Modules & Shared UI",
    path: "src/features/** · src/components/**",
    detail: "Modular portal UI built from reusable, theme-aware, accessible primitives.",
  },
  {
    icon: Database,
    title: "Typed Service Interfaces",
    path: "src/services/** · src/types/**",
    detail: "Data-access contracts ready to swap Phase 1 demo services with Supabase + PostgreSQL.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Localization",
    path: "src/config/** · src/i18n/**",
    detail: "Configurable pilot settings, non-sensitive local preferences only, and EN/ML dictionaries.",
  },
];

const UNRESOLVED_DATA_POINTS = [
  "Official crest/logo permission, college/department codes, and verified contact address",
  "Approved academic scheme, semester subjects, credits, and official syllabus PDFs",
  "Attendance minimum percentage, condonation rules, and GPA/CGPA calculation formula",
  "Real faculty directory entries and role/approval workflow matrix",
  "Official academic calendar, fee rules, privacy/consent notices, and security review",
  "Licensed/faculty-approved study materials for future RAG indexing and lab validation",
];

export function ArchitectureView() {
  const { t, tf } = useLocale();
  const totalScreens = BLUEPRINT_AREAS.reduce((acc, area) => acc + area.screenCount, 0);

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner compact />

      <PageHeader
        eyebrow={t("arch.eyebrow")}
        title={t("arch.title")}
        description={t("arch.desc")}
      />

      <SectionCard
        title={t("arch.layerTitle")}
        description={t("arch.layerDesc")}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.title}
                className="flex items-start gap-3 rounded-xl border border-border bg-background/60 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/25 dark:text-sky-200">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-semibold text-foreground">{layer.title}</p>
                  <p className="font-mono text-[11px] text-secondary break-all">{layer.path}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {layer.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard
        title={tf("arch.mapTitle", { count: totalScreens })}
        description={t("arch.mapDesc")}
        action={<Badge variant="teal">{t("arch.mapBadge")}</Badge>}
      >
        <ResponsiveTableRegion label={tf("common.tableScrollRegionAria", { label: t("arch.title") })}>
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-3 pr-4 font-semibold">{t("arch.colArea")}</th>
                <th className="py-3 px-4 font-semibold">{t("arch.colMilestone")}</th>
                <th className="py-3 px-4 font-semibold text-right">{t("arch.colScreens")}</th>
                <th className="py-3 px-4 font-semibold">{t("arch.colRoutes")}</th>
                <th className="py-3 pl-4 font-semibold">{t("arch.colStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {BLUEPRINT_AREAS.map((area) => (
                <tr key={area.id} id={area.id} className="scroll-mt-24 align-top">
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-foreground">{area.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground max-w-xs">
                      {area.description}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-muted-foreground">
                    M{area.milestone}
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-foreground">
                    {area.screenCount}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-secondary max-w-[260px] break-words">
                    {area.routePrefix}
                  </td>
                  <td className="py-3.5 pl-4">
                    <StatusPill status={area.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResponsiveTableRegion>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title={t("arch.demoIdsTitle")}
          description={t("arch.demoIdsDesc")}
        >
          <ul className="space-y-2.5">
            {INSTITUTION_CONFIG.demoAccounts.map((account) => (
              <li
                key={account.email}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-foreground break-all">
                    {account.email}
                  </p>
                  <p className="text-xs text-muted-foreground">{account.scopeNote}</p>
                </div>
                <Badge variant="outline" className="capitalize">
                  {t(`role.${account.role}`)}
                </Badge>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title={t("arch.unresolvedTitle")}
          description={t("arch.unresolvedDesc")}
        >
          <Alert variant="warning" title={t("arch.unresolvedAlertTitle")}>
            {t("arch.unresolvedAlertBody")}
          </Alert>
          <ul className="mt-3.5 space-y-2 text-xs text-muted-foreground list-disc pl-5 leading-relaxed">
            {UNRESOLVED_DATA_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </div>
  );
}
