"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, FlaskConical, Lock, Play, ShieldAlert } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionCard } from "@/components/shared/section-card";
import { RouteGuard } from "@/features/auth/route-guard";
import { useVirtualLab } from "@/features/virtual-lab/virtual-lab-provider";
import { useLocale } from "@/i18n/use-locale";

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabDetailView({ experimentId }: { experimentId: string }) {
  return (
    <RouteGuard route={`/virtual-lab/experiment/${experimentId}`} routeTitle="Experiment Detail" allowedRoles={LAB_ROLES}>
      <VirtualLabDetailContent experimentId={experimentId} />
    </RouteGuard>
  );
}

function VirtualLabDetailContent({ experimentId }: { experimentId: string }) {
  const { t } = useLocale();
  const { getExperimentById, markExperimentVisited } = useVirtualLab();
  const exp = getExperimentById(experimentId);

  React.useEffect(() => {
    if (exp) {
      markExperimentVisited(exp.id);
    }
  }, [exp, markExperimentVisited]);

  if (!exp) {
    return (
      <div className="flex flex-col gap-6">
        <DemoModeBanner />
        <EmptyState
          icon={<FlaskConical className="h-6 w-6 text-secondary" />}
          title={t("lab.detNotFoundTitle")}
          description={t("lab.detNotFoundDesc")}
          action={<Link href="/virtual-lab/experiments" className={buttonClasses({ variant: "default", size: "sm" })}>{t("library.backToCatalogue")}</Link>}
        />
      </div>
    );
  }

  const isLive = exp.availability === "simulator_ready" && exp.simulatorRoute;
  const diffLabel =
    exp.difficulty === "beginner"
      ? t("status.beginner")
      : exp.difficulty === "intermediate"
        ? t("status.intermediate")
        : t("status.advanced");

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <Link href="/virtual-lab/experiments" className={buttonClasses({ variant: "ghost", size: "sm", className: "w-fit" })}>
        <ArrowLeft className="h-4 w-4" /> {t("library.backToCatalogue")}
      </Link>

      <PageHeader
        eyebrow={`${exp.subjectCode} · ${exp.category} · ${diffLabel}`}
        title={exp.title}
        description={exp.aim}
        actions={
          isLive ? (
            <Link href={exp.simulatorRoute!} className={buttonClasses({ variant: "secondary" })}>
              <Play className="h-4 w-4" /> {t("lab.openSimBtn")}
            </Link>
          ) : (
            <Button disabled variant="outline" title={t("lab.catUnavailableTitle")}>
              <Lock className="h-4 w-4" /> {t("lab.detSimUnavailable")}
            </Button>
          )
        }
      />

      {!isLive ? (
        <Alert variant="warning" title={t("lab.detPreviewAlertTitle")}>
          {t("lab.detPreviewAlertBody")}
        </Alert>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title={t("lab.detTheoryTitle")} action={exp.formulaLabel ? <Badge variant="teal" className="font-mono text-[10px]">{exp.formulaLabel}</Badge> : undefined}>
          <p className="text-sm text-muted-foreground leading-relaxed">{exp.theorySummary}</p>
        </SectionCard>
        <SectionCard title={t("lab.detApparatusTitle")}>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground">
            {exp.apparatus.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title={t("lab.detProcedureTitle")}>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground">
            {exp.procedure.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </SectionCard>
        <SectionCard title={t("lab.detSafetyTitle")}>
          <div className="space-y-3">
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {exp.safetyNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-lg border border-secondary/25 bg-secondary/10 p-3 text-sm text-foreground">
              <strong>{t("lab.detExpectedOutcome")}</strong> {exp.expectedOutcome}
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title={t("lab.detVivaTitle")}>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground">
          {exp.vivaQuestions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </SectionCard>
    </div>
  );
}
