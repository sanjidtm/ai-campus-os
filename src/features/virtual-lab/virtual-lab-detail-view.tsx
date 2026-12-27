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

const LAB_ROLES = ["student", "faculty", "admin"] as const;

export function VirtualLabDetailView({ experimentId }: { experimentId: string }) {
  return (
    <RouteGuard route={`/virtual-lab/experiment/${experimentId}`} routeTitle="Experiment Detail" allowedRoles={LAB_ROLES}>
      <VirtualLabDetailContent experimentId={experimentId} />
    </RouteGuard>
  );
}

function VirtualLabDetailContent({ experimentId }: { experimentId: string }) {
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
          title="Experiment template not found"
          description="This experiment ID does not exist in the current demo catalogue."
          action={<Link href="/virtual-lab/experiments" className={buttonClasses({ variant: "default", size: "sm" })}>Back to Catalogue</Link>}
        />
      </div>
    );
  }

  const isLive = exp.availability === "simulator_ready" && exp.simulatorRoute;

  return (
    <div className="flex flex-col gap-6">
      <DemoModeBanner />
      <Link href="/virtual-lab/experiments" className={buttonClasses({ variant: "ghost", size: "sm", className: "w-fit" })}>
        <ArrowLeft className="h-4 w-4" /> Back to Catalogue
      </Link>

      <PageHeader
        eyebrow={`${exp.subjectCode} · ${exp.category} · ${exp.difficulty}`}
        title={exp.title}
        description={exp.aim}
        actions={
          isLive ? (
            <Link href={exp.simulatorRoute!} className={buttonClasses({ variant: "secondary" })}>
              <Play className="h-4 w-4" /> Launch Ohm&apos;s Law Simulator
            </Link>
          ) : (
            <Button disabled variant="outline" title="Interactive simulator is deferred beyond Phase 1">
              <Lock className="h-4 w-4" /> Simulator Unavailable (Preview Only)
            </Button>
          )
        }
      />

      {!isLive ? (
        <Alert variant="warning" title="Preview & Instructions Only">
          Only Ohm&apos;s Law Verification includes a working browser simulator in Phase 1. No calculations are simulated or faked for this experiment template.
        </Alert>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Theory Summary" action={exp.formulaLabel ? <Badge variant="teal" className="font-mono text-[10px]">{exp.formulaLabel}</Badge> : undefined}>
          <p className="text-sm text-muted-foreground leading-relaxed">{exp.theorySummary}</p>
        </SectionCard>
        <SectionCard title="Apparatus List (Configurable Template)">
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground">
            {exp.apparatus.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Procedure">
          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground">
            {exp.procedure.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </SectionCard>
        <SectionCard title="Safety Notes & Expected Outcome">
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
              <strong>Expected Outcome:</strong> {exp.expectedOutcome}
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Sample Viva Questions">
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground">
          {exp.vivaQuestions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </SectionCard>
    </div>
  );
}
